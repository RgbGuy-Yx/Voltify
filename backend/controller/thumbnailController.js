const Thumbnail = require("../models/Thumbnail");
const ai = require("../config/gemini");
const cloudinary = require("cloudinary").v2;

const GEMINI_IMAGE_MODEL =
  process.env.GEMINI_IMAGE_MODEL || "gemini-2.0-flash-exp-image-generation";

cloudinary.config({ secure: true });

const isLikelyBase64 = (value) => {
  if (!value || typeof value !== "string") {
    return false;
  }

  const normalized = value.replace(/\s/g, "");
  if (!normalized || normalized.length < 100) {
    return false;
  }

  return /^[A-Za-z0-9+/=]+$/.test(normalized);
};

const parseRetryAfterSeconds = (errorMessage = "") => {
  const match = errorMessage.match(/Please retry in\s+([0-9]+(?:\.[0-9]+)?)s/i);

  if (!match) {
    return null;
  }

  const retryAfter = Math.ceil(Number(match[1]));
  return Number.isNaN(retryAfter) ? null : retryAfter;
};

const extractImageDataFromGeminiResponse = (response) => {
  const candidates = response?.candidates || [];

  for (const candidate of candidates) {
    const parts = candidate?.content?.parts || [];
    for (const part of parts) {
      if (part?.inlineData?.data) {
        return {
          base64: part.inlineData.data,
          mimeType: part.inlineData.mimeType || "image/png",
        };
      }
    }
  }

  const rawText = response?.text?.();
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Gemini did not return image data");
  }

  const trimmed = rawText.trim();
  const dataUrlMatch = trimmed.match(/^data:(image\/[\w.+-]+);base64,([A-Za-z0-9+/=\r\n]+)$/);

  if (dataUrlMatch) {
    return {
      mimeType: dataUrlMatch[1],
      base64: dataUrlMatch[2].replace(/\s/g, ""),
    };
  }

  const normalized = trimmed
    .replace(/^```[a-zA-Z]*\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  if (isLikelyBase64(normalized)) {
    return {
      mimeType: "image/png",
      base64: normalized.replace(/\s/g, ""),
    };
  }

  throw new Error("Gemini response did not contain valid base64 image data");
};

const uploadToCloudinary = async (buffer) => {
  if (
    !process.env.CLOUDINARY_URL &&
    (!process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET)
  ) {
    throw new Error(
      "Cloudinary credentials missing. Set CLOUDINARY_URL or CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET"
    );
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "voltify-thumbnails",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        if (!result?.secure_url) {
          return reject(new Error("Cloudinary upload did not return secure_url"));
        }

        resolve(result.secure_url);
      }
    );

    stream.end(buffer);
  });
};

// Style descriptions for prompt generation
const stylePrompts = {
  "Bold & Graphic": "Bold, graphic design with strong geometric shapes, high contrast, and dynamic compositions. Sharp edges, modern typography, and eye-catching visual hierarchy.",
  "Tech/Futuristic": "Futuristic tech aesthetic with neon glows, digital elements, circuit patterns, holographic effects, and sleek modern interfaces. Cyberpunk-inspired with high-tech vibes.",
  "Minimalist": "Clean minimalist design with ample white space, simple shapes, subtle colors, and elegant typography. Focus on clarity and sophistication.",
  "Photorealistic": "Ultra-realistic photographic quality with natural lighting, depth of field, and lifelike details. Professional photography aesthetic.",
  "Illustrated": "Hand-drawn or digital illustration style with artistic flair, creative textures, and expressive character designs. Vibrant and imaginative."
};

// Color scheme descriptions
const colorSchemeDescriptions = {
  "vibrant": "Vibrant, saturated colors with high energy - bright reds, electric blues, vivid yellows, and punchy magentas.",
  "sunset": "Warm sunset gradient - orange, pink, purple, and golden yellow tones creating a dreamy atmosphere.",
  "forest": "Natural forest palette - deep greens, earthy browns, moss tones, and natural wood colors.",
  "neon": "Electric neon colors - bright cyan, hot pink, lime green, and purple glows against dark backgrounds.",
  "purple": "Rich purple spectrum - from lavender to deep violet, with hints of magenta and blue undertones.",
  "monochrome": "Monochromatic black, white, and gray scale with strong contrast and dramatic lighting.",
  "ocean": "Oceanic blues and teals - from deep navy to turquoise, with seafoam and aqua accents.",
  "pastel": "Soft pastel palette - light pinks, baby blues, mint greens, and gentle lavender tones."
};

/**
 * Create a new thumbnail
 * POST /api/thumbnails
 * Protected Route
 */
exports.createThumbnail = async (req, res) => {
  let thumbnail;

  try {
    // Get userId from session
    const userId = req.session.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    // Extract fields from request body
    const {
      title,
      description,
      style,
      aspect_ratio,
      color_scheme,
      text_overlay,
      user_prompt,
    } = req.body;

    // Validate required fields
    if (!title || !style) {
      return res.status(400).json({
        success: false,
        message: "Title and style are required fields",
      });
    }

    // Create initial thumbnail document with isGenerating: true
    thumbnail = new Thumbnail({
      userId,
      title,
      description,
      style,
      aspect_ratio: aspect_ratio || "16:9",
      color_scheme,
      text_overlay: text_overlay !== undefined ? text_overlay : true,
      user_prompt,
      image_url: null,
      isGenerating: true,
    });

    // Save initial thumbnail
    await thumbnail.save();

    // ============================================
    // AI Generation Call
    // ============================================
    
    // 1. Retrieve style description
    const styleDescription = stylePrompts[style] || "";

    // 2. Retrieve color scheme description
    const colorDescription = color_scheme
      ? colorSchemeDescriptions[color_scheme]
      : "";

    // 3. Build high-quality structured AI prompt
    const finalPrompt = `
Create a high-CTR YouTube thumbnail for maximum engagement.

Main Title: "${title}"
${description ? `Description: ${description}` : ""}

Visual Style: ${styleDescription}
Color Mood: ${colorDescription}

Aspect Ratio: ${aspect_ratio || "16:9"}

Additional Instructions:
${user_prompt || "Make it highly engaging and scroll-stopping."}

Design Requirements:
- Bold, readable overlay text with the title prominently displayed
- Strong focal subject that draws the eye immediately
- Clean background separation with depth
- Professional lighting that enhances the subject
- Expressive emotions or facial expressions if people are included
- Optimized composition following rule of thirds
- High contrast for visibility in small thumbnails
- Professional, polished, and optimized for YouTube CTR
${text_overlay ? "- Include text overlay with dynamic typography" : ""}

Create a thumbnail that stops scrolling and demands clicks.`;

    // 4. Store the prompt
    thumbnail.prompt_used = finalPrompt;

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is missing in backend .env");
    }

    // 5. Call Gemini image generation model
    const model = ai.getGenerativeModel({ model: GEMINI_IMAGE_MODEL });
    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const { base64 } = extractImageDataFromGeminiResponse(response);

    let imageUrl;
    try {
      const buffer = Buffer.from(base64, "base64");

      if (!buffer.length) {
        throw new Error("Generated image buffer is empty");
      }

      imageUrl = await uploadToCloudinary(buffer);
    } catch (uploadError) {
      console.error("Cloudinary upload failed:", uploadError);
      throw new Error(`Failed to upload generated thumbnail to Cloudinary: ${uploadError.message}`);
    }

    // ============================================
    // Update thumbnail with generated content
    // ============================================
    thumbnail.image_url = imageUrl;
    thumbnail.cloudinary_image_url = imageUrl;
    thumbnail.isGenerating = false;

    // Save updated thumbnail
    await thumbnail.save();

    return res.status(201).json({
      success: true,
      thumbnail,
    });
  } catch (error) {
    console.error("Error creating thumbnail:", error);

    if (thumbnail && thumbnail.isGenerating) {
      try {
        thumbnail.isGenerating = false;
        await thumbnail.save();
      } catch (saveError) {
        console.error("Failed to update thumbnail generation state:", saveError);
      }
    }

    const errorMessage = error?.message || "Unknown error";
    const isQuotaError =
      errorMessage.includes("429 Too Many Requests") ||
      errorMessage.includes("Quota exceeded") ||
      errorMessage.includes("rate-limits") ||
      errorMessage.includes("RESOURCE_EXHAUSTED");

    if (isQuotaError) {
      const retryAfter = parseRetryAfterSeconds(errorMessage);

      if (retryAfter) {
        res.set("Retry-After", String(retryAfter));
      }

      return res.status(429).json({
        success: false,
        message: "Gemini quota exceeded. Please retry later or enable billing in Google AI Studio.",
        retryAfterSeconds: retryAfter,
        error: errorMessage,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create thumbnail",
      error: errorMessage,
    });
  }
};

/**
 * Get all thumbnails for logged-in user
 * GET /api/thumbnails
 * Protected Route
 */
exports.getUserThumbnails = async (req, res) => {
  try {
    // Get userId from session
    const userId = req.session.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    // Fetch thumbnails for user, sorted by createdAt descending
    const thumbnails = await Thumbnail.find({ userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      thumbnails,
    });
  } catch (error) {
    console.error("Error fetching user thumbnails:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch thumbnails",
    });
  }
};

/**
 * Get a specific thumbnail by ID
 * GET /api/thumbnails/:id
 * Protected Route
 */
exports.getThumbnailById = async (req, res) => {
  try {
    // Get userId from session
    const userId = req.session.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    // Get thumbnail ID from params
    const { id } = req.params;

    // Find thumbnail
    const thumbnail = await Thumbnail.findById(id);

    // Check if thumbnail exists
    if (!thumbnail) {
      return res.status(404).json({
        success: false,
        message: "Thumbnail not found",
      });
    }

    // Ensure thumbnail belongs to logged-in user
    if (thumbnail.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized access to this thumbnail",
      });
    }

    return res.status(200).json({
      success: true,
      thumbnail,
    });
  } catch (error) {
    console.error("Error fetching thumbnail:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch thumbnail",
    });
  }
};

/**
 * Delete a specific thumbnail by ID
 * DELETE /api/thumbnails/:id
 * Protected Route
 */
exports.deleteThumbnail = async (req, res) => {
  try {
    // Get userId from session
    const userId = req.session.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    // Get thumbnail ID from params
    const { id } = req.params;

    // Find thumbnail
    const thumbnail = await Thumbnail.findById(id);

    // Check if thumbnail exists
    if (!thumbnail) {
      return res.status(404).json({
        success: false,
        message: "Thumbnail not found",
      });
    }

    // Ensure thumbnail belongs to logged-in user
    if (thumbnail.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized access to this thumbnail",
      });
    }

    // Delete image from Cloudinary if it exists
    if (thumbnail.image_url) {
      const imageUrl = new URL(thumbnail.image_url);
      const pathnameParts = imageUrl.pathname.split("/").filter(Boolean);
      const fileWithExtension = pathnameParts[pathnameParts.length - 1] || "";
      const filename = fileWithExtension.split(".")[0];

      if (filename) {
        const publicId = `voltify-thumbnails/${filename}`;
        await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
      }
    }

    // Delete thumbnail document from MongoDB
    await Thumbnail.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Thumbnail deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting thumbnail:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete thumbnail",
    });
  }
};

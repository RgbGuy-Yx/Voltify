const Thumbnail = require("../models/Thumbnail");
const cloudinary = require("cloudinary").v2;

const NVIDIA_FLUX_INVOKE_URL =
  "https://ai.api.nvidia.com/v1/genai/black-forest-labs/flux.2-klein-4b";
const NVIDIA_DEFAULT_WIDTH = 1024;
const NVIDIA_DEFAULT_HEIGHT = 1024;
const NVIDIA_DEFAULT_SEED = 0;
const NVIDIA_DEFAULT_STEPS = 4;
const NVIDIA_MAX_PROMPT_LENGTH = 800;

cloudinary.config({ secure: true });

const parseRetryAfterSeconds = (errorMessage = "") => {
  const match = errorMessage.match(/Please retry in\s+([0-9]+(?:\.[0-9]+)?)s/i);

  if (!match) {
    return null;
  }

  const retryAfter = Math.ceil(Number(match[1]));
  return Number.isNaN(retryAfter) ? null : retryAfter;
};

const parseBase64ImageFromNvidiaResponse = (responseBody) => {
  if (!responseBody || typeof responseBody !== "object") {
    return null;
  }

  if (
    Array.isArray(responseBody.artifacts) &&
    responseBody.artifacts[0] &&
    typeof responseBody.artifacts[0].base64 === "string" &&
    responseBody.artifacts[0].base64.trim()
  ) {
    return responseBody.artifacts[0].base64.trim();
  }

  if (typeof responseBody.image === "string" && responseBody.image.trim()) {
    return responseBody.image.trim();
  }

  if (typeof responseBody.b64_json === "string" && responseBody.b64_json.trim()) {
    return responseBody.b64_json.trim();
  }

  if (Array.isArray(responseBody.data)) {
    for (const item of responseBody.data) {
      if (item && typeof item === "object") {
        if (typeof item.b64_json === "string" && item.b64_json.trim()) {
          return item.b64_json.trim();
        }

        if (typeof item.image === "string" && item.image.trim()) {
          return item.image.trim();
        }
      }
    }
  }

  return null;
};

const normalizePromptText = (value = "") => String(value).replace(/\s+/g, " ").trim();

const extractBase64Payload = (value = "") => {
  const normalized = String(value || "").trim();
  if (!normalized) {
    return null;
  }

  const match = normalized.match(/^data:image\/[a-zA-Z0-9.+-]+;base64,(.+)$/);
  if (match && match[1]) {
    return match[1].trim();
  }

  return normalized;
};

const clampPromptLength = (prompt, maxLength = NVIDIA_MAX_PROMPT_LENGTH) => {
  const normalized = normalizePromptText(prompt);
  if (normalized.length <= maxLength) {
    return normalized;
  }

  // Preserve whole words and add ellipsis when truncating.
  const truncated = normalized.slice(0, Math.max(0, maxLength - 3));
  const lastSpace = truncated.lastIndexOf(" ");
  const safeCut = lastSpace > 40 ? truncated.slice(0, lastSpace) : truncated;
  return `${safeCut}...`;
};

const buildNvidiaPrompt = ({
  title,
  description,
  styleDescription,
  colorDescription,
  aspectRatio,
  userPrompt,
  textOverlay,
}) => {
  const parts = [
    "Create a high-CTR YouTube thumbnail, professional and click-worthy.",
    `Title text: "${normalizePromptText(title)}".`,
    description ? `Context: ${normalizePromptText(description)}.` : "",
    styleDescription ? `Style: ${normalizePromptText(styleDescription)}.` : "",
    colorDescription ? `Color palette: ${normalizePromptText(colorDescription)}.` : "",
    // We handle dimension calculation in fetchNvidiaFluxImageBuffer, 
    // but keeping it in prompt helps some models.
    `Aspect ratio: ${normalizePromptText(aspectRatio || "16:9")}.`,
    textOverlay
      ? "Use bold readable text overlay, strong contrast, clear focal subject, clean depth separation."
      : "No text overlay; focus on strong subject, high contrast, clean composition.",
    `Extra direction: ${normalizePromptText(userPrompt || "Make it highly engaging and scroll-stopping.")}.`,
  ].filter(Boolean);

  return clampPromptLength(parts.join(" "));
};

const getDimensionsFromAspectRatio = (aspectRatio) => {
  // Target around 1024x1024 total area or slightly more for quality
  // standard formats for Flux/stable diffusion sueleen ser multiplos de 8 o 16
  switch (aspectRatio) {
    case "16:9":
      return { width: 1280, height: 720 };
    case "9:16":
      return { width: 720, height: 1280 };
    case "4:3":
      return { width: 1024, height: 768 };
    case "1:1":
    default:
      return { width: 1024, height: 1024 };
  }
};

const fetchNvidiaFluxImageBuffer = async (prompt, aspectRatio) => {
  const apiKey = (process.env.NVIDIA_API_KEY || "").trim();

  if (!apiKey) {
    throw new Error("NVIDIA_API_KEY is missing in backend .env");
  }

  const { width: dynamicWidth, height: dynamicHeight } = getDimensionsFromAspectRatio(aspectRatio);

  const width = Number(process.env.NVIDIA_IMAGE_WIDTH) || dynamicWidth;
  const height = Number(process.env.NVIDIA_IMAGE_HEIGHT) || dynamicHeight;
  const seed = Number(process.env.NVIDIA_IMAGE_SEED ?? NVIDIA_DEFAULT_SEED);
  const steps = Number(process.env.NVIDIA_IMAGE_STEPS) || NVIDIA_DEFAULT_STEPS;

  const payload = {
    prompt,
    width,
    height,
    seed,
    steps,
  };

  const response = await fetch(NVIDIA_FLUX_INVOKE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const retryAfterHeader = response.headers.get("retry-after");
    const errorBody = await response.text().catch(() => "");
    const statusMessage = `NVIDIA FLUX API request failed with status ${response.status}`;
    const retryMessage = retryAfterHeader ? ` Retry-After=${retryAfterHeader}` : "";
    throw new Error(`${statusMessage}.${retryMessage}${errorBody ? ` ${errorBody}` : ""}`.trim());
  }

  const contentType = (response.headers.get("content-type") || "").toLowerCase();
  if (contentType.startsWith("image/")) {
    const arrayBuffer = await response.arrayBuffer();
    const directBuffer = Buffer.from(arrayBuffer);
    if (!directBuffer.length) {
      throw new Error("NVIDIA FLUX API returned an empty direct image response");
    }
    return directBuffer;
  }

  const responseText = await response.text().catch(() => "");
  let responseBody = null;
  try {
    responseBody = responseText ? JSON.parse(responseText) : null;
  } catch (parseError) {
    throw new Error(
      `NVIDIA FLUX API returned non-JSON response. Content-Type=${contentType || "unknown"}. Body=${responseText}`
    );
  }

  const imageBase64 = parseBase64ImageFromNvidiaResponse(responseBody);

  if (!imageBase64) {
    throw new Error(
      `NVIDIA FLUX API response did not include a base64 image. Keys: ${Object.keys(responseBody || {}).join(", ")}`
    );
  }

  const buffer = Buffer.from(extractBase64Payload(imageBase64), "base64");
  if (!buffer.length) {
    throw new Error("NVIDIA FLUX API returned an empty image buffer");
  }

  return buffer;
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

    // 3. Build NVIDIA-safe prompt (model enforces max length 800 chars)
    const finalPrompt = buildNvidiaPrompt({
      title,
      description,
      styleDescription,
      colorDescription,
      aspectRatio: aspect_ratio || "16:9",
      userPrompt: user_prompt,
      textOverlay: text_overlay !== undefined ? text_overlay : true,
    });

    // 4. Store the prompt
    thumbnail.prompt_used = finalPrompt;

    // 5. Generate image with NVIDIA FLUX endpoint
    console.log("[NVIDIA FLUX] Requesting generated image for prompt:", finalPrompt);
    const imageBuffer = await fetchNvidiaFluxImageBuffer(finalPrompt, aspect_ratio || "16:9");

    let imageUrl;
    try {
      imageUrl = await uploadToCloudinary(imageBuffer);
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
      errorMessage.includes("status 429") ||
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
        message: "Image generation is rate-limited. Please retry later.",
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

/**
 * Get all community thumbnails (public - no auth required)
 * GET /api/thumbnails/community
 */
exports.getCommunityThumbnails = async (req, res) => {
  try {
    const thumbnails = await Thumbnail.find({
      isGenerating: false,
      image_url: { $ne: null },
    })
      .sort({ createdAt: -1 })
      .populate("userId", "name")
      .lean();

    const result = thumbnails.map((t) => ({
      ...t,
      userName: t.userId?.name || "Unknown User",
      userId: t.userId?._id || t.userId,
    }));

    return res.status(200).json({
      success: true,
      thumbnails: result,
    });
  } catch (error) {
    console.error("Error fetching community thumbnails:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch community thumbnails",
    });
  }
};

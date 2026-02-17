const Thumbnail = require("../models/Thumbnail");
const ai = require("../config/gemini");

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
    let thumbnail = new Thumbnail({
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

    // 5. Call Gemini image generation model
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const generatedImageUrl = response.text().trim();

    // ============================================
    // Update thumbnail with generated content
    // ============================================
    thumbnail.image_url = generatedImageUrl;
    thumbnail.isGenerating = false;

    // Save updated thumbnail
    await thumbnail.save();

    return res.status(201).json({
      success: true,
      thumbnail,
    });
  } catch (error) {
    console.error("Error creating thumbnail:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create thumbnail",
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

const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = (process.env.GEMINI_API_KEY || "").trim();

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing in environment variables");
}

const ai = new GoogleGenerativeAI(apiKey);

module.exports = ai;

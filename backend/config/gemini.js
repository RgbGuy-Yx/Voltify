const { GoogleGenerativeAI } = require("@google/generative-ai");

const ai = new GoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
});

module.exports = ai;

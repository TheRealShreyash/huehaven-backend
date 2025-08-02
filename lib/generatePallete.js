import { GoogleGenerativeAI } from "@google/generative-ai";

export async function generatePalettes(baseColor) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.ADMIN_GEMINI_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
      Generate 5 different color palettes based on the color ${baseColor}.
      For each palette, provide:
      1. A name for the palette
      2. 5 colors in hex format (including the base color)
      3. A short description of the palette's mood or use case
      
      Format your response as a valid JSON array with objects having the properties:
      {
        "name": "Palette Name",
        "colors": ["#hex1", "#hex2", "#hex3", "#hex4", "#hex5"],
        "description": "Short description of the palette"
      }
      
      Ensure all colors work well together and follow color theory principles.
      Make sure the JSON is valid and properly formatted.
    `;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // Extract JSON from the response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error("Failed to parse JSON from response");
    }

    const palettes = JSON.parse(jsonMatch[0]);
    return palettes;
  } catch (error) {
    console.error("Error generating palettes:", error);
    return [
      {
        name: "Error Palette",
        colors: [baseColor, "#ffffff", "#f0f0f0", "#e0e0e0", "#d0d0d0"],
        description: "Failed to generate palettes. Please try again.",
      },
    ];
  }
}

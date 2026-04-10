import { GoogleGenAI } from "@google/genai"; // New import

// Initialize the client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || ""
});

export const parseJobDescription = async (jdText: string) => {
  // The new SDK uses ai.models.generateContent directly
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite", // Or "gemini-2.0-flash" if available
    contents: `
      Extract the following information from this job description and return it as a JSON object:
      Fields: companyName, role, requiredSkills (array), niceToHaveSkills (array), seniority, location.

      Job Description:
      ${jdText}
    `,
    config: {
      responseMimeType: "application/json" // Native JSON output mode
    }
  });

  // The response text is accessed directly
  if(typeof response.text !== 'string') {
    throw new Error("Unexpected response from AI Model. Please try again.");
  }
  return JSON.parse(response.text);
};

export const generateResumeSuggestions = async (jdText: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: `
      Based on this job description, generate 3 to 5 specific, high-impact resume bullet points 
      tailored to this role. Return them as a simple array of strings.

      Job Description:
      ${jdText}
    `
  });

  return response.text; 
};
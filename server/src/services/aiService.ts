import { GoogleGenAI } from "@google/genai";

export const parseJobDescription = async (jdText: string) => {
  // 1. Check for key ONLY when the function runs
  const apiKey = process.env.GEMINI_API_KEY;
  console.log("AI Service - Is key present?:", !!apiKey);

  if (!apiKey) {
    throw new Error("API Key missing in AI Service layer");
  }

  // 2. Initialize the client locally
  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
      Extract the following information from this job description and return it as a JSON object:
      Fields: companyName, role, requiredSkills (array), niceToHaveSkills (array), seniority, location.
      
      Job Description:
      ${jdText}
    `,
    config: { responseMimeType: "application/json" }
  });
  if(typeof(response.text) !== 'string') {
    throw new Error("Unexpected response format from Gemini");
  }
  return JSON.parse(response.text);
};

export const generateResumeSuggestions = async (jdText: string) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("API Key missing");

  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
      Based on this job description, generate 3 to 5 specific, high-impact resume bullet points 
      tailored to this role. Return them as a simple array of strings.
      
      Job Description:
      ${jdText}
    `
  });
  
  //this is a comment
  // this is added just to check if the files are being updated properly on github 
  // thank you for reading this comment, have a nice day :D 
  
  // Try to parse as JSON array, fallback to raw text if Gemini returns a string
  try {
    if(typeof(response.text) !== 'string') {
    throw new Error("Unexpected response format from Gemini");
  }
    const parsed = JSON.parse(response.text);
    return Array.isArray(parsed) ? parsed : [response.text];
  } catch (e) {
    return [response.text];
  }
};
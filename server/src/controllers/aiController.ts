import { Request, Response } from 'express';
import { parseJobDescription, generateResumeSuggestions } from '../services/aiService';

export const processJobAI = async (req: Request, res: Response) => {
  try {
    const { jdText } = req.body;

    if (!jdText) {
      return res.status(400).json({ message: "Job description text is required" });
    }

    // 1. Parse the JD [cite: 32]
    const parsedData = await parseJobDescription(jdText);

    // 2. Generate suggestions [cite: 38]
    const suggestions = await generateResumeSuggestions(jdText);

    res.json({
      parsedData,
      suggestions
    });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ message: "AI processing failed" }); // [cite: 36]
  }
};
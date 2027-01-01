import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Set GEMINI_API_KEY in a .env file
const API_KEY = process.env.GEMINI_API_KEY || "";

const genAI = new GoogleGenerativeAI(API_KEY);

const gemini_pro_model = genAI.getGenerativeModel({ model: "gemini-pro" });

export async function textInputService(prompt: string): Promise<string> {
  const result = await gemini_pro_model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  return text;
}

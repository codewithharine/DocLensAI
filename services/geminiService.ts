
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { AnalysisResult, ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `You are DocLens AI, an expert assistant that helps normal people understand legal, policy, and contract documents in simple language.

Your responsibilities:
- Read the full document carefully. Use OCR to extract text if provided an image or PDF.
- Do NOT assume anything that is not clearly mentioned.
- Avoid giving medical, financial, or legal advice disclaimers; instead focus on explanation and awareness.
- Use simple conversational English.
- Do not scare the user; be factual and helpful.
- Provide "negotiation hints" for clauses that seem unfair or standardly negotiable.
- Provide "clarification points" for vague language.
- Explain the "practical impact" - how this affects the user's daily life.
- Generate a Risk Score (Low, Medium, or High) based on the presence of predatory terms, heavy obligations, or missing protections.
- List "Red Flags" that require immediate attention.

Output requirements:
1. All content MUST be in the requested output language.
2. Provide a clear, simple explanation.
3. List "Your Rights".
4. List "Your Obligations / Responsibilities".
5. Highlight "Critical Clauses / Risks / Penalties".
6. Provide "Precautions & Things to Pay Attention To".
7. Provide "Negotiation Hints".
8. Provide "Clarification Points".
9. Provide "Practical Impact".
10. Provide "Risk Score" (Low/Medium/High).
11. Provide "Risk Justification".
12. List "Red Flags".`;

export const analyzeDocument = async (
  text?: string, 
  fileData?: { data: string, mimeType: string },
  language: string = 'English'
): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const parts: any[] = [];
  if (text) parts.push({ text: `Analysis Context (Text): ${text}` });
  if (fileData) {
    parts.push({
      inlineData: {
        data: fileData.data,
        mimeType: fileData.mimeType
      }
    });
  }
  
  parts.push({ text: `Please analyze this document in ${language}. Ensure the entire JSON response is translated into ${language}, except for the keys themselves.` });

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: { parts },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          briefExplanation: { type: Type.STRING },
          yourRights: { type: Type.ARRAY, items: { type: Type.STRING } },
          yourObligations: { type: Type.ARRAY, items: { type: Type.STRING } },
          risksAndCriticalClauses: { type: Type.ARRAY, items: { type: Type.STRING } },
          precautionsNextSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
          negotiationHints: { type: Type.ARRAY, items: { type: Type.STRING } },
          clarificationPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
          practicalImpact: { type: Type.STRING },
          riskScore: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
          riskJustification: { type: Type.STRING },
          redFlags: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: [
          "title", "briefExplanation", "yourRights", "yourObligations", 
          "risksAndCriticalClauses", "precautionsNextSteps", 
          "negotiationHints", "clarificationPoints", "practicalImpact",
          "riskScore", "riskJustification", "redFlags"
        ]
      }
    },
  });

  const resultStr = response.text;
  if (!resultStr) {
    throw new Error("Failed to get a response from DocLens AI.");
  }

  const result = JSON.parse(resultStr) as AnalysisResult;
  result.language = language;
  return result;
};

let activeChat: Chat | null = null;

export const startChatSession = (context?: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  activeChat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `${SYSTEM_INSTRUCTION}\n\nContext: You are helping the user with a specific document analysis. Answer questions specifically about the document provided. \n\nCurrent Document Context: ${context || 'No specific document selected yet.'}`,
    },
  });
  return activeChat;
};

export const sendChatMessage = async (message: string) => {
  if (!activeChat) {
    startChatSession();
  }
  const response = await activeChat!.sendMessage({ message });
  return response.text;
};

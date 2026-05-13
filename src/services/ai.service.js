import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

// Initialize properly
const genAI = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

export async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    try {
        // Use the current 2026 stable model
        const model = genAI.models.get("gemini-3.1-flash");

        const prompt = `Generate a JSON interview report for:
        Resume: ${resume}
        Self-Description: ${selfDescription}
        Job: ${jobDescription}`;

        // Set a signal or timeout to prevent "forever" hangs
        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            config: {
                responseMimeType: "application/json",
                responseSchema: interviewReportSchema,
                // Add a constraint to ensure it doesn't loop
                maxOutputTokens: 2000, 
            },
        });

        // Use .parsed if available, otherwise manual parse
        return result.parsed || JSON.parse(result.text());

    } catch (error) {
        console.error("❌ GENERATOR ERROR:", error);
        throw error; // Throw so the controller can catch it
    }
}
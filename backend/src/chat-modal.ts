import { ChatOpenAI } from "@langchain/openai";
import { ChatGoogle } from "@langchain/google";
import { ChatGroq } from "@langchain/groq";
import { loadEnv } from "./env";
import { AIProvider } from "./type";


export function createChatModal():{provider:AIProvider,model:any} {
    loadEnv();
    const preferredProvider = (process.env.provider ?? "").toLowerCase();
    const openAIKey = process.env.APIOpenAIKey;
    const isOpenAIConfigured = Boolean(openAIKey);
    const geminiKey = process.env.APIGeminiKey;
    const geminiModel = process.env.ModelGeminiKey;
    const isGeminiConfigured = Boolean(geminiKey);
    const groqKey = process.env.APIGroqKey;
    const groqModel = process.env.ModelGroqKey;
    const isGroqConfigured = Boolean(groqKey);

    const commonConfig = {
        temperature:0,
    } as const;


    if (preferredProvider === "openai" && isOpenAIConfigured) {
        return {
            provider: "openai",
            model: new ChatOpenAI({
                ...commonConfig,
                model: process.env.ModelOpenAIKey,
                apiKey: openAIKey,
            }),
        };
    }
    if (preferredProvider === "gemini" && isGeminiConfigured) {
        if (!geminiModel) {
            throw new Error("ModelGeminiKey is required when the Gemini provider is selected.");
        }
        return {
            provider: "gemini",
            model: new ChatGoogle({
                ...commonConfig,
                model: geminiModel,
                apiKey: geminiKey,
            }),
        };
    }
    if (preferredProvider === "groq" && isGroqConfigured) {
        if (!groqModel) {
            throw new Error("ModelGroqKey is required when the Groq provider is selected.");
        }
        return {
            provider: "groq",
            model: new ChatGroq({
                ...commonConfig,
                model: groqModel,
                apiKey: groqKey,
            }),
        };
    }

    throw new Error("No valid provider is configured. Please check your environment variables.");
}
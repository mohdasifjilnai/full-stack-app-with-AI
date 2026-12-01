import { createChatModal } from "./chat-modal";
import { ResultSchema, type ResultType } from "./schema";

export async function structuredOutput(query: string): Promise<ResultType> {
    const { model } = createChatModal();

    const system = "You are a concise assistant. Return only the requested structured output.";
    const user = `Summarize for beginners:\n${query}\nReturn summary (a short paragraph) and confidence (a number between 0 and 100).`;
    const structuredModel = model.withStructuredOutput(ResultSchema);

    const result = await structuredModel.invoke([
        { role: "system", content: system },
        { role: "user", content: user },
    ]);
    return result;
}
import { createChatModal } from "./chat-modal";
import { ResultSchema, type ResultType } from "./schema";

export async function structuredOutput(query: string): Promise<ResultType> {
    const { model } = createChatModal();

    const system="You are a concise assitant . return only the requested json"
    const user=`Summarize for beginners:\n` +`${query}\n`+`. Return Feilds : summary (Short Paragraph), confidence (Number between 0 and 100) `  
    const structuredModel = model.withStructuredOutput(ResultSchema);

    const result = await structuredModel.invoke({ role: "user", content: user }, { role: "system", content: system });
    return result;
}
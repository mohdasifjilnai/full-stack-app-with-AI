import {z} from "zod";

export const ResultSchema = z.object({
    summary:z.string().min(1).max(1000),
    confidence:z.number().min(0).max(100),
})


export type  ResultType = z.infer<typeof ResultSchema>;


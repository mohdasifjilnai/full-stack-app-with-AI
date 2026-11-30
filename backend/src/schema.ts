import {z} from "zod";

export const ResultSchema = z.object({
    summary:z.string().min(1).max(1000)
})


export type  ResultType = z.infer<typeof ResultSchema>;


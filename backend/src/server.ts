import { loadEnv } from "./env";
import express from "express";
import cors from "cors";
import { structuredOutput } from "./structured-output";


loadEnv();


const app=express();
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST","PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
}

));

app.use(express.json());  

app.post("/ask", async (req, res) => {
    try{
        const { query } = req.body ?? {};
        if(!query || typeof query !== "string") {
            return res.status(400).json({ error: "Field 'Query' is required and must be a string" });
        }
        const result = await structuredOutput(query);
        return res.status(200).json(result);

    }catch (error) {
        console.error("Error in /ask route:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
})

app.get("/users",(req,res)=>{
    res.send("Hello World user");
})

app.listen(5000,()=>{
    console.log("Server is running on port 5000");
})
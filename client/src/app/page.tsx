"use client";//TODO: learn more about this directive: https://nextjs.org/docs/getting-started/react-essentials#use-client

import { Button } from "@/components/ui/button";
import { Card,CardContent,CardHeader,CardTitle } from "@/components/ui/card";
import { useRef, useState } from "react";

type Answer = {
  summary: string;
  confidence: number;
};

export default function Home() {
 const[query, setQuery] =  useState("")
 const[answer, setAnswer] =  useState<Answer []>([])
 const [loading, setLoading] = useState(false);

//  const fromRef=useRef<HTMLFormElement>(null);

 const inputRef=useRef<HTMLInputElement>(null);

 async function handleSubmit(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  setLoading(true);
  const q=query.trim();
  if(!q || loading) return;
  try{
    const response = await fetch("/api/ask",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({query:q})
    })
    if(!response.ok){
      throw new Error("Failed to fetch answer");
    }
    const data = await response.json();
    const {summary, confidence} = data as Answer;
    setAnswer(prev => [...prev, {summary, confidence}]);
    setQuery("");
    inputRef.current?.focus();
  }catch(error){
    console.error("Error fetching answer:",error);
  }finally{
    setLoading(false);
  }
 }
  return (
    <div className="min-h-dvh w-full bg-zinc-50">
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-24 pt-10">
        <header>
          <h1 className="text-xl font-semibold tracking-tight">AI Research Assistant</h1>
        </header>
        <Card className="min-h-0 flex-1 overflow-hidden">
          <CardHeader className="flex flex-col gap-2">
            <CardTitle>Answers</CardTitle>
           
          </CardHeader>
           <CardContent className="h-full overflow-y-auto">
              <div className="text-sm text-zinc-500">
                {answer.length > 0
                  ? answer.map((ans, index) => (
                      <div key={index}>
                        <p className="font-semibold">Answer {index + 1}:</p>
                        <p>{ans.summary}</p>
                        <p className="text-xs text-zinc-400">
                          Confidence: {ans.confidence}%
                        </p>
                      </div>
                    ))
                  : <p>No answers yet. Ask a question below.</p>}
              </div>
            </CardContent>
        </Card>
        <form className="mt-4 flex gap-2" onSubmit={handleSubmit} >
          <input
            type="text"
            placeholder="Type your questions"
            className="flex-1 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading}
          />
          <Button type="submit" className="h-11 cursor-pointer disabled:cursor-not-allowed" disabled={loading}>
            Ask
          </Button>
        </form>
      </div>

    </div>
  );
}

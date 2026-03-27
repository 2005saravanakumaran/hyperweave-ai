import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: Request) {
  try {
    const { prompt, mode } = await req.json();

    // Initialize clients (Keys should be in .env)
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

    // Orchestration logic based on mode
    // In a real scenario, we'd call these concurrently or based on logic
    
    let responseData: any = {
      openai: "OpenAI API Key missing. Please add OPENAI_API_KEY to your environment.",
      gemini: "Gemini API Key missing. Please add GEMINI_API_KEY to your environment."
    };

    if (process.env.OPENAI_API_KEY) {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
      });
      responseData.openai = completion.choices[0].message.content;
    }

    if (process.env.GEMINI_API_KEY) {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      responseData.gemini = result.response.text();
    }

    return NextResponse.json(responseData);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
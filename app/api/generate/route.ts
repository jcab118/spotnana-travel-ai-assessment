import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prompt = body?.prompt;

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        { error: "A valid prompt is required." },
        { status: 400 }
      );
    }

    const completion = await client.responses.create({
      model: "gpt-4.1-mini",
      input: `You are a helpful travel assistant. Respond clearly and concisely to this travel-related request:\n\n${prompt}`,
    });

    const responseText = completion.output_text?.trim();

    if (!responseText) {
      return NextResponse.json(
        { error: "No response was generated." },
        { status: 500 }
      );
    }

    return NextResponse.json({ response: responseText });
  } catch (error) {
    console.error("Generate API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while generating the response." },
      { status: 500 }
    );
  }
}
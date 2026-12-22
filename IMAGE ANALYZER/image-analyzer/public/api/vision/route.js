import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req) {
  try {
    console.log("API HIT");

    const { text, img_url } = await req.json();

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "user",
          content: [
            { type: "input_text", text },
            {
              type: "input_image",
              image_url: img_url,
            },
          ],
        },
      ],
    });

    return NextResponse.json({
      result: response.output_text,
    });

  } catch (error) {
    console.error("ERROR:", error);
    return NextResponse.json({
      error: error.message,
    });
  }
}
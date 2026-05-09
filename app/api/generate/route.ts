import { NextRequest, NextResponse } from "next/server";
import { generateWithAI, resumeOptimization } from "@/lib/ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, type, context } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    let response: string;

    switch (type) {
      case "resume-summary":
        response = await generateWithAI({
          prompt: `Create a compelling professional summary (2-3 sentences) for a resume:\n\n${prompt}`,
          maxTokens: 300,
        });
        break;

      case "experience-rewrite":
        response = await generateWithAI({
          prompt: `Rewrite this work experience entry to be more impactful:\n\n${prompt}`,
          maxTokens: 500,
        });
        break;

      case "ats-optimization":
        response = await resumeOptimization(prompt, context);
        break;

      case "skills":
        response = await generateWithAI({
          prompt: `Extract and suggest 10 relevant skills from this resume:\n\n${prompt}\n\nReturn only a comma-separated list.`,
          maxTokens: 300,
        });
        break;

      default:
        response = await generateWithAI({ prompt });
    }

    return NextResponse.json({ success: true, data: response });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Failed to generate content. Please try again." },
      { status: 500 }
    );
  }
}

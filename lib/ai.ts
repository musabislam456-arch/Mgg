import Groq from "groq-sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export interface AIGenerationOptions {
  prompt: string;
  maxTokens?: number;
  temperature?: number;
  useGroqFirst?: boolean;
}

export async function generateWithAI(options: AIGenerationOptions): Promise<string> {
  const {
    prompt,
    maxTokens = 1000,
    temperature = 0.7,
    useGroqFirst = true,
  } = options;

  // Input validation
  if (!prompt || prompt.trim().length === 0) {
    throw new Error("Prompt cannot be empty");
  }

  if (useGroqFirst) {
    try {
      const message = await groq.messages.create({
        model: "llama-3.1-8b-instant",
        max_tokens: maxTokens,
        temperature,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      });

      const content = message.content[0];
      if (content.type === "text") {
        return content.text;
      }
    } catch (error) {
      console.error("Groq API error, falling back to Gemini:", error);
      // Fall through to Gemini
    }
  }

  // Fallback to Gemini
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
    const result = await model.generateContent({
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
          role: "user",
        },
      ],
      generationConfig: {
        maxOutputTokens: maxTokens,
        temperature,
      },
    });

    const response = result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("AI generation failed. Please try again later.");
  }
}

export async function resumeOptimization(
  resumeContent: string,
  jobDescription?: string
): Promise<string> {
  const prompt = `You are an expert resume writer and ATS (Applicant Tracking System) optimization specialist. 
  
Please analyze and optimize the following resume for ATS compatibility and improve its content:

RESUME:
${resumeContent}

${jobDescription ? `JOB DESCRIPTION:\n${jobDescription}` : ""}

Provide:
1. ATS-optimized version of the resume
2. Key improvements made
3. Score out of 100 for ATS compatibility

Format the response clearly with sections.`;

  return generateWithAI({ prompt, maxTokens: 1500 });
}

export async function generateCoverLetter(
  resumeContent: string,
  jobDescription: string,
  companyName: string
): Promise<string> {
  const prompt = `You are an expert professional cover letter writer.

Based on this resume and job description, write a compelling cover letter:

RESUME:
${resumeContent}

JOB DESCRIPTION:
${jobDescription}

COMPANY:
${companyName}

Write a professional, engaging cover letter that:
- Opens with a strong hook
- Highlights relevant skills and experience
- Shows understanding of the company and role
- Includes a strong closing call-to-action`;

  return generateWithAI({ prompt, maxTokens: 1000 });
}

export async function generateResumeSummary(resumeContent: string): Promise<string> {
  const prompt = `Create a compelling 2-3 sentence professional summary for this resume:

${resumeContent}

The summary should:
- Be impactful and memorable
- Highlight key strengths
- Be tailored for ATS systems
- Use power words`;

  return generateWithAI({ prompt, maxTokens: 300 });
}

export async function generateSkills(
  resumeContent: string,
  jobDescription?: string
): Promise<string[]> {
  const prompt = `Extract and suggest relevant skills for this resume${
    jobDescription ? " based on the job description" : ""
  }:

RESUME:
${resumeContent}

${jobDescription ? `JOB DESCRIPTION:\n${jobDescription}` : ""}

Return ONLY a comma-separated list of relevant skills (no other text or formatting).`;

  const response = await generateWithAI({ prompt, maxTokens: 300 });
  return response
    .split(",")
    .map((skill) => skill.trim())
    .filter((skill) => skill.length > 0);
}

export async function rewriteExperience(
  experienceText: string,
  jobDescription?: string
): Promise<string> {
  const prompt = `Rewrite this work experience entry to be more impactful and ATS-friendly${
    jobDescription ? ", considering this job description" : ""
  }:

EXPERIENCE:
${experienceText}

${jobDescription ? `JOB DESCRIPTION:\n${jobDescription}` : ""}

Guidelines:
- Use action verbs
- Include metrics and numbers
- Highlight achievements
- Be concise but impactful
- Use ATS-friendly formatting`;

  return generateWithAI({ prompt, maxTokens: 500 });
}

export async function generateInterviewQuestions(jobTitle: string): Promise<string[]> {
  const prompt = `Generate 10 common interview questions for a ${jobTitle} position.

Return ONLY the questions, one per line, numbered 1-10. No additional text.`;

  const response = await generateWithAI({ prompt, maxTokens: 800 });
  return response
    .split("\n")
    .filter((q) => q.trim().length > 0)
    .map((q) => q.replace(/^\d+\.\s*/, "").trim());
}

export async function generateLinkedInBio(resumeContent: string): Promise<string> {
  const prompt = `Create a compelling LinkedIn bio (160 characters max) based on this resume:

${resumeContent}

The bio should:
- Be engaging and professional
- Highlight key strengths
- Include relevant keywords
- Be exactly 160 characters or less`;

  return generateWithAI({ prompt, maxTokens: 200 });
}

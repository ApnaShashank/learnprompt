import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { callGroq } from '@/lib/groq';
import dbConnect from '@/lib/db';
import History from '@/models/History';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !(session.user as any).id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const systemPrompt = `You are a world-class Prompt Engineer and Analyzer. 
Your job is to analyze the user's prompt and evaluate its quality.
You must return a valid JSON object matching the exact structure below. Do not include markdown blocks or any other text.
{
  "score": <number between 1.0 and 10.0, e.g., 7.5>,
  "label": "<a 1-word label like OPTIMIZED, WEAK, STRONG, etc.>",
  "summary": "<a 1-sentence summary of the prompt's overall strength/weakness>",
  "clarity": <number between 0 and 100>,
  "creativity": <number between 0 and 100>,
  "issues": [
    {
      "title": "<short issue title>",
      "severity": "<CRITICAL, MODERATE, or MINOR>",
      "description": "<short description of why this is an issue>"
    }
  ],
  "suggestions": [
    {
      "title": "<short suggestion title>",
      "example": "<a brief example of what to add/change>"
    }
  ]
}`;

    const responseData = await callGroq(
      [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Please analyze this prompt:\n\n"${prompt}"` }
      ],
      {
        response_format: { type: 'json_object' }
      }
    );
    const content = responseData.content;

    let parsedResult;
    try {
      parsedResult = JSON.parse(content);
    } catch (e) {
      console.error("Failed to parse LLM JSON output:", content);
      return NextResponse.json({ error: 'Failed to generate analysis' }, { status: 500 });
    }

    // Save to History
    await dbConnect();
    await History.create({
      user: (session.user as any).id,
      tool: 'analyzer',
      input: prompt,
      output: content,
    });

    return NextResponse.json({ result: parsedResult });
  } catch (error: any) {
    console.error('Analyzer Route Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

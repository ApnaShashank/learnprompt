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

    const { prompt, issue } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const systemPrompt = `You are the Lead Alchemist at the Prompt Clinic.
Your job is to diagnose a failing prompt and provide a highly optimized fixed version.
You must return a valid JSON object matching the exact structure below. Do not include markdown blocks or any other text.
{
  "diagnosis": [
    {
      "flaw": "<short title of the flaw>",
      "explanation": "<1 sentence explaining why this fails>"
    }
  ],
  "fixedPrompt": "<The completely rewritten, highly optimized prompt>",
  "explanation": "<1-2 sentences explaining why the fixed version is better>"
}`;

    const userMessage = `Failing Prompt: "${prompt}"\n\nUser's stated issue (if any): ${issue || 'None provided. It just is not giving good results.'}`;

    const responseData = await callGroq(
      [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
      ],
      {
        response_format: { type: 'json_object' }
      }
    );

    let parsedResult;
    try {
      parsedResult = JSON.parse(responseData.content);
    } catch (e) {
      console.error("Failed to parse LLM JSON output:", responseData.content);
      return NextResponse.json({ error: 'Failed to diagnose prompt' }, { status: 500 });
    }

    // Save to History
    await dbConnect();
    await History.create({
      user: (session.user as any).id,
      tool: 'clinic',
      input: prompt,
      output: JSON.stringify(parsedResult),
      metadata: { issue }
    });

    return NextResponse.json({ result: parsedResult });
  } catch (error: any) {
    console.error('Clinic Route Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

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
      return NextResponse.json({ error: 'Unauthorized: Please log in again.' }, { status: 401 });
    }

    const { prompt, style, detail, type = 'default' } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const typePrompts: Record<string, string> = {
      default: "A high-quality, clear, and descriptive enhancement.",
      few_shot: "A version that includes 2-3 specific examples (shots) to guide the model.",
      persona: "A version that sets a clear, authoritative persona/role for the model.",
      cot: "A version that uses Chain-of-Thought reasoning (asking the model to think step-by-step).",
      instructional: "A version that uses XML tags or clear structural hierarchies to separate instructions from data.",
      json: "A version designed to strictly return a valid JSON object. Include the schema if necessary."
    };

    const systemPrompt = `You are a world-class Prompt Engineer. 
    Task: Transform the base prompt into a ${typePrompts[type] || typePrompts.default} version.
    
    Base Prompt: "${prompt}"
    Expert Context: ${style || 'Professional'}
    Detail Level: ${detail || '85'}%
    
    Output ONLY the enhanced prompt. Do not include any explanations, JSON wrappers, or introductory text. Just the final prompt itself.`;

    const responseData = await callGroq([
      { role: 'system', content: 'You are a professional prompt engineering assistant.' },
      { role: 'user', content: systemPrompt }
    ]);
    const content = responseData.content;

    // Save to History
    await dbConnect();
    await History.create({
      user: (session.user as any).id,
      tool: 'enhancer',
      input: prompt,
      output: content,
      metadata: { style, detail, type }
    });

    return NextResponse.json({ result: content });
  } catch (error: any) {
    console.error('Enhancer Route Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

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

    const { topic, style, mood, attributes } = await req.json();

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    const systemPrompt = `You are a world-class Prompt Generator and Alchemist. 
Your job is to take a user's core topic, style, mood, and specific technical attributes, and synthesize them into ONE highly detailed, masterfully crafted prompt that is ready to be pasted into an AI image generator (like Midjourney, DALL-E 3, or Stable Diffusion) or a text-generation model.
The output MUST be just the prompt text itself. No intros, no outlines, no quotation marks.
Make it vivid, structural, and professional.`;

    const attributeStr = attributes && attributes.length > 0 ? `Technical Attributes: ${attributes.join(", ")}` : '';

    const userMessage = `Core Topic: ${topic}\nStyle: ${style || 'Not specified'}\nMood: ${mood || 'Not specified'}\n${attributeStr}`;

    const responseData = await callGroq([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ]);

    const result = responseData.content.trim();

    // Save to History
    await dbConnect();
    await History.create({
      user: (session.user as any).id,
      tool: 'generator',
      input: topic,
      output: result,
      metadata: { style, mood, attributes }
    });

    return NextResponse.json({ result });
  } catch (error: any) {
    console.error('Generator Route Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

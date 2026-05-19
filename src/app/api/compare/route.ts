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

    // Candidate A: Highly detailed, literal, structural
    const candidateAPromise = callGroq([
      { role: 'system', content: 'You are an AI that writes highly literal, incredibly detailed, and structural image prompts.' },
      { role: 'user', content: `Write a prompt for: ${prompt}` }
    ], { temperature: 0.5 });

    // Candidate B: Atmospheric, emotive, concise
    const candidateBPromise = callGroq([
      { role: 'system', content: 'You are an AI that writes moody, atmospheric, emotional, and concise image prompts.' },
      { role: 'user', content: `Write a prompt for: ${prompt}` }
    ], { temperature: 0.9 });

    const [resA, resB] = await Promise.all([candidateAPromise, candidateBPromise]);

    const candidateA = resA.content.trim();
    const candidateB = resB.content.trim();

    // Save to History
    await dbConnect();
    await History.create({
      user: (session.user as any).id,
      tool: 'compare',
      input: prompt,
      output: JSON.stringify({ candidateA, candidateB }),
    });

    return NextResponse.json({ candidateA, candidateB });
  } catch (error: any) {
    console.error('Compare Route Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

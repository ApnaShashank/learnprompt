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

    const { prompt, temperature, topP } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    // Call LLM
    const start = performance.now();
    const responseData = await callGroq(
      [
        { role: 'user', content: prompt }
      ],
      {
        temperature: parseFloat(temperature) || 0.7,
        // Groq API supports top_p, but we'll keep the groq.ts type signature simple for now and use temperature.
      }
    );
    const end = performance.now();
    
    const latencyMs = Math.round(end - start);

    // Save to History
    await dbConnect();
    await History.create({
      user: (session.user as any).id,
      tool: 'lab',
      input: prompt,
      output: responseData.content,
      metadata: { temperature, topP, latency: latencyMs, tokens: responseData.usage.total_tokens }
    });

    return NextResponse.json({ 
      result: responseData.content, 
      latency: latencyMs,
      tokens: responseData.usage.total_tokens 
    });
  } catch (error: any) {
    console.error('Lab Route Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

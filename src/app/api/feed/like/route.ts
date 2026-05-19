import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Prompt from '@/models/Prompt';

export async function POST(request: Request) {
  try {
    const { promptId, action } = await request.json();
    if (!promptId) {
      return NextResponse.json({ error: 'Prompt ID is required' }, { status: 400 });
    }

    await dbConnect();

    const incValue = action === 'like' ? 1 : -1;
    
    // Find prompt and update its upvote count. Ensure upvotes never go below 0.
    const prompt = await Prompt.findById(promptId);
    if (!prompt) {
      return NextResponse.json({ error: 'Prompt not found' }, { status: 404 });
    }

    let newUpvotes = (prompt.upvotes || 0) + incValue;
    if (newUpvotes < 0) newUpvotes = 0;

    prompt.upvotes = newUpvotes;
    await prompt.save();

    return NextResponse.json({
      success: true,
      votes: prompt.upvotes,
    });
  } catch (error: any) {
    console.error('Like API error:', error);
    return NextResponse.json({ error: error.message || 'Failed to update likes' }, { status: 500 });
  }
}

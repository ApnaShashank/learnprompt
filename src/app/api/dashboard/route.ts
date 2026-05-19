import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Prompt from '@/models/Prompt';

export async function GET() {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    let promptsCreated = 0;
    let totalUpvotes = 0;
    let recentPrompts: any[] = [];
    let savedPrompts: any[] = [];

    // Let's count some system defaults to populate if empty
    const totalPromptsCount = await Prompt.countDocuments();

    if (userId) {
      promptsCreated = await Prompt.countDocuments({ author: userId });
      
      const upvotesAgg = await Prompt.aggregate([
        { $match: { author: userId } },
        { $group: { _id: null, total: { $sum: '$upvotes' } } }
      ]);
      totalUpvotes = upvotesAgg[0]?.total || 0;

      recentPrompts = await Prompt.find({ author: userId })
        .sort({ createdAt: -1 })
        .limit(4)
        .lean();

      // If user has no recent prompts, fall back to global ones
      if (recentPrompts.length === 0) {
        recentPrompts = await Prompt.find({ visibility: 'public' })
          .sort({ createdAt: -1 })
          .limit(4)
          .lean();
      }

      savedPrompts = await Prompt.find({ author: { $ne: userId }, visibility: 'public' })
        .sort({ upvotes: -1 })
        .limit(4)
        .lean();
    } else {
      promptsCreated = totalPromptsCount;
      
      const upvotesAgg = await Prompt.aggregate([
        { $group: { _id: null, total: { $sum: '$upvotes' } } }
      ]);
      totalUpvotes = upvotesAgg[0]?.total || 0;

      recentPrompts = await Prompt.find({ visibility: 'public' })
        .sort({ createdAt: -1 })
        .limit(4)
        .lean();

      savedPrompts = await Prompt.find({ visibility: 'public' })
        .sort({ upvotes: -1 })
        .limit(4)
        .lean();
    }

    return NextResponse.json({
      promptsCreated,
      totalUpvotes,
      recent: recentPrompts.map(p => ({
        id: p._id.toString(),
        title: p.title,
        category: p.tags?.[0] || 'Prompt',
        time: formatTime(p.createdAt),
        uses: p.forks || 0
      })),
      saved: savedPrompts.map(p => ({
        id: p._id.toString(),
        title: p.title,
        category: p.tags?.[0] || 'Prompt',
        uses: p.upvotes || 0
      }))
    });
  } catch (error: any) {
    console.error('Dashboard API error:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard metrics' }, { status: 500 });
  }
}

function formatTime(date: Date | string): string {
  const now = new Date();
  const then = new Date(date);
  const diff = Math.floor((now.getTime() - then.getTime()) / 1000);
  if (diff < 60) return 'Just Now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

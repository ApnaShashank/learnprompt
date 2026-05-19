import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Prompt from '@/models/Prompt';

export async function GET(request: Request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const sort = searchParams.get('sort') || 'votes';
    const tag = searchParams.get('tag') || '';
    const limit = parseInt(searchParams.get('limit') || '50');

    // Build filter
    const filter: any = { visibility: 'public' };
    if (tag && tag !== 'All') {
      filter.tags = { $in: [tag] };
    }

    // Build sort
    const sortObj: any = {};
    if (sort === 'votes' || sort === 'Trending') {
      sortObj.upvotes = -1;
    } else if (sort === 'Top') {
      sortObj.upvotes = -1;
      sortObj.forks = -1;
    } else {
      // Latest
      sortObj.createdAt = -1;
    }

    const prompts = await Prompt.find(filter)
      .sort(sortObj)
      .limit(limit)
      .select('title preview content image tags upvotes forks isDynamic isPremium createdAt author')
      .populate('author', 'name')
      .lean();

    // Transform to feed item format
    const feedItems = prompts.map((p: any) => ({
      id: p._id.toString(),
      title: p.title,
      preview: p.preview || p.content.substring(0, 120) + '...',
      prompt: p.content,
      image: p.image || null,
      tags: p.tags || [],
      votes: p.upvotes >= 1000 ? `${(p.upvotes / 1000).toFixed(1)}k` : String(p.upvotes),
      forks: p.forks,
      author: p.author?.name ? `@${p.author.name.toLowerCase().replace(/\s+/, '_')}` : '@learnprompt',
      time: formatTime(p.createdAt),
      isDynamic: p.isDynamic || false,
      isPremium: p.isPremium || false,
    }));

    return NextResponse.json(feedItems);
  } catch (error) {
    console.error('Feed API error:', error);
    return NextResponse.json({ error: 'Failed to fetch feed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !(session.user as any).id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, preview, content, image, tags, model } = body;

    if (!title || !content) {
      return NextResponse.json({ error: 'Title and Content are required' }, { status: 400 });
    }

    await dbConnect();

    // Process tags
    let processedTags: string[] = [];
    if (typeof tags === 'string') {
      processedTags = tags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);
    } else if (Array.isArray(tags)) {
      processedTags = tags.map((t) => String(t).trim()).filter((t) => t.length > 0);
    }

    const newPrompt = await Prompt.create({
      title,
      preview: preview || content.substring(0, 120) + '...',
      content,
      image: image || undefined,
      tags: processedTags,
      model: model || 'GPT-4o',
      author: (session.user as any).id,
      visibility: 'public',
      upvotes: 0,
      forks: 0,
      isDynamic: false,
      isPremium: false,
    });

    return NextResponse.json({ success: true, prompt: newPrompt });
  } catch (error: any) {
    console.error('Publish API error:', error);
    return NextResponse.json({ error: error.message || 'Failed to publish prompt' }, { status: 500 });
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

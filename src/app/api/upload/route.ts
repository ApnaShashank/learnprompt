import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !(session.user as any).id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64File = buffer.toString('base64');

    const imageKitForm = new FormData();
    imageKitForm.append('file', base64File);
    imageKitForm.append('fileName', file.name || 'upload.png');

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY || '';
    const authHeader = `Basic ${Buffer.from(privateKey + ':').toString('base64')}`;

    const response = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
      method: 'POST',
      headers: {
        Authorization: authHeader,
      },
      body: imageKitForm,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('ImageKit upload error:', data);
      return NextResponse.json({ error: data.message || 'ImageKit upload failed' }, { status: response.status });
    }

    return NextResponse.json({ url: data.url });
  } catch (error: any) {
    console.error('Upload API route error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

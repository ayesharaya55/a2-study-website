import { generateLecture } from '@/lib/groqClient';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { subject, topic, format } = await request.json();

    if (!subject || !topic) {
      return NextResponse.json(
        { error: 'Subject and topic are required' },
        { status: 400 }
      );
    }

    const lectureContent = await generateLecture(
      subject,
      topic,
      format || 'text'
    );

    return NextResponse.json({
      subject,
      topic,
      format: format || 'text',
      content: lectureContent,
      generatedAt: new Date(),
    });
  } catch (error) {
    console.error('Lectures API Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate lecture' },
      { status: 500 }
    );
  }
}

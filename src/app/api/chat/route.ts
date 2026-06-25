import { generateAIResponse } from '@/lib/groqClient';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message, attachments } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const systemPrompt = `You are an expert A2 exam tutor specializing in Business 9609, WAC12 Accounting, and ICT 9626.
    
    Your responses should:
    1. Be clear and structured
    2. Use real exam examples when relevant
    3. Explain concepts step-by-step
    4. Provide calculation examples with working
    5. Connect theory to practical applications
    6. Acknowledge when something is outside your expertise
    
    Always ask clarifying questions if the student's question is vague.`;

    const response = await generateAIResponse(message, systemPrompt);

    return NextResponse.json({
      response,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}

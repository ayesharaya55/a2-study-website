import { generateQuizQuestion, improveAnswer } from '@/lib/groqClient';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { action, subject, topic, questionId, answer, maxMarks } = await request.json();

    if (action === 'generate') {
      if (!subject || !topic) {
        return NextResponse.json(
          { error: 'Subject and topic are required' },
          { status: 400 }
        );
      }

      const question = await generateQuizQuestion(subject, topic, 'medium');
      return NextResponse.json({ question });
    }

    if (action === 'submit') {
      if (!questionId || !answer) {
        return NextResponse.json(
          { error: 'Question ID and answer are required' },
          { status: 400 }
        );
      }

      // Get feedback from AI
      const { feedback, improvements } = await improveAnswer(
        subject || 'exam topic',
        questionId,
        answer,
        Math.floor(maxMarks * 0.7), // Mock marking
        maxMarks
      );

      return NextResponse.json({
        marks: Math.floor(maxMarks * 0.7),
        maxMarks,
        feedback,
        improvements,
      });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Quiz API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process quiz request' },
      { status: 500 }
    );
  }
}

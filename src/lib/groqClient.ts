import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.NEXT_PUBLIC_GROQ_API_KEY,
});

export async function generateAIResponse(prompt: string, systemMessage?: string): Promise<string> {
  try {
    const message = await groq.messages.create({
      model: 'mixtral-8x7b-32768', // Free tier model
      max_tokens: 1024,
      system: systemMessage || 'You are a helpful A2 exam study assistant.',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const responseContent = message.content[0];
    if (responseContent.type === 'text') {
      return responseContent.text;
    }
    return 'Unable to generate response';
  } catch (error) {
    console.error('Groq API Error:', error);
    throw error;
  }
}

export async function generateQuizQuestion(
  subject: string,
  topic: string,
  difficulty: string
): Promise<string> {
  const prompt = `Generate a ${difficulty} A2 ${subject} exam question about ${topic}. Include the question, answer options (if multiple choice), and mark allocation. Format as JSON.`;
  return generateAIResponse(prompt, `You are an A2 exam question generator for ${subject}.`);
}

export async function generateLecture(
  subject: string,
  topic: string,
  format: 'text' | 'audio'
): Promise<string> {
  const prompt = `Create a comprehensive A2 lecture on ${topic} in ${subject}. Make it suitable for exam preparation. Use clear explanations, examples, and structure it with headings.`;
  return generateAIResponse(prompt, `You are an expert A2 ${subject} tutor creating educational content.`);
}

export async function improveAnswer(
  subject: string,
  question: string,
  userAnswer: string,
  marks: number,
  maxMarks: number
): Promise<{ feedback: string; improvements: string[] }> {
  const prompt = `Analyze this A2 ${subject} exam answer:\n\nQuestion: ${question}\n\nUser's Answer: ${userAnswer}\n\nMarks: ${marks}/${maxMarks}\n\nProvide detailed feedback on:\n1. What was good about the answer\n2. Areas for improvement\n3. Specific points they missed\n4. How to structure the answer better\n\nFormat as JSON with 'feedback' and 'improvements' array.`;

  const response = await generateAIResponse(prompt, `You are an expert A2 ${subject} examiner and tutor.`);
  
  try {
    return JSON.parse(response);
  } catch {
    return {
      feedback: response,
      improvements: [],
    };
  }
}

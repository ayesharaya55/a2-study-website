// Subject Types
export type Subject = 'business' | 'accounting' | 'ict';
export type Paper = 'paper3' | 'paper4';
export type QuestionType = 'knowledge' | 'application' | 'analysis' | 'evaluation';

// Business 9609
export interface BusinessQuestion {
  id: string;
  paper: 'paper3' | 'paper4';
  marks: number;
  type: 'calculation' | 'theory' | 'case-study';
  content: string;
  caseStudy?: string;
  markingScheme: string;
  answerGuide: {
    knowledge: string[];
    application: string[];
    analysis: string[];
    evaluation: string[];
  };
}

// WAC12 Accounting
export interface AccountingQuestion {
  id: string;
  section: 'A' | 'B';
  marks: number;
  type: 'calculation' | 'theory';
  content: string;
  sourceBooklet?: FinancialData;
  markingScheme: string;
  formulas?: string[];
}

export interface FinancialData {
  transactions: Transaction[];
  backgroundInfo: string;
}

export interface Transaction {
  date: string;
  description: string;
  amount: number;
  category: string;
}

// ICT 9626
export interface ICTQuestion {
  id: string;
  paper: 'paper3' | 'paper4';
  type: 'mcq' | 'practical';
  content: string;
  options?: string[];
  correctAnswer?: string | number;
  sourceFiles?: SourceFile[];
  markingScheme: string;
}

export interface SourceFile {
  name: string;
  content: string;
  language: string;
}

// Study Tips
export interface StudyTip {
  id: string;
  subject: Subject;
  topic: string;
  paper?: Paper;
  content: string;
  examples: Example[];
  keyPoints: string[];
}

export interface Example {
  title: string;
  description: string;
  solution: string;
  sourceReference?: string; // Past paper reference
}

// Chat & AI
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  attachments?: FileAttachment[];
}

export interface FileAttachment {
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface AILecture {
  id: string;
  subject: Subject;
  topic: string;
  title: string;
  content: string; // Text-based content
  audioUrl?: string; // Audio lecture URL
  duration?: number; // Duration in seconds
}

// Quiz Progress
export interface QuizProgress {
  questionId: string;
  userAnswer: any;
  marks: number;
  maxMarks: number;
  feedback: string;
  improvementPoints: string[];
  timestamp: Date;
}

// User Profile
export interface UserProfile {
  id: string;
  email: string;
  name: string;
  subjects: Subject[];
  quizHistory: QuizProgress[];
  bookmarks: StudyTip[];
  createdAt: Date;
  updatedAt: Date;
}

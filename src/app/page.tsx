'use client';

import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { BookOpen, Calculator, Code, MessageCircle, Headphones, Zap } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Master Your A2 Exams
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Comprehensive study platform for Cambridge A2 Business 9609, WAC12 Accounting, and ICT 9626 with AI-powered learning, unlimited quizzes, and expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/business" className="btn-primary">
                Start Studying
              </Link>
              <Link href="/chat" className="btn-secondary">
                Ask AI Tutor
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose A2 Study Hub?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card">
              <BookOpen size={40} className="text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Comprehensive Study Tips</h3>
              <p className="text-gray-600">
                Detailed explanations on Knowledge, Application, Analysis & Evaluation with real past paper examples.
              </p>
            </div>
            <div className="card">
              <Zap size={40} className="text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Unlimited Practice Quizzes</h3>
              <p className="text-gray-600">
                AI-generated questions with automatic marking, feedback, and improvement suggestions.
              </p>
            </div>
            <div className="card">
              <MessageCircle size={40} className="text-green-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI Chat Tutor</h3>
              <p className="text-gray-600">
                24/7 assistance with file uploads, powered by Groq API for instant responses.
              </p>
            </div>
            <div className="card">
              <Headphones size={40} className="text-orange-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI Lectures</h3>
              <p className="text-gray-600">
                Text-based and audio lectures covering all theory topics with detailed explanations.
              </p>
            </div>
            <div className="card">
              <Calculator size={40} className="text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">All Formulas & Resources</h3>
              <p className="text-gray-600">
                Complete formula lists, marking schemes, and past paper references for all subjects.
              </p>
            </div>
            <div className="card">
              <Code size={40} className="text-red-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Practical Content</h3>
              <p className="text-gray-600">
                Actual source files and practical questions for ICT with detailed walkthroughs.
              </p>
            </div>
          </div>
        </section>

        {/* Subjects Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white rounded-2xl my-16 shadow-lg">
          <h2 className="text-4xl font-bold text-center mb-12">Choose Your Subject</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Business 9609 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-blue-700 mb-4">Business 9609</h3>
              <p className="text-gray-700 mb-4">
                Master business concepts with paper-specific study tips.
              </p>
              <div className="space-y-2 mb-6 text-sm text-gray-600">
                <p>✓ Paper 3: 8-mark & 12-mark questions</p>
                <p>✓ Paper 4: 20-mark theory questions</p>
                <p>✓ All topics with case studies</p>
                <p>✓ 6+ question types per topic</p>
              </div>
              <Link href="/business" className="btn-primary w-full text-center">
                Start Business
              </Link>
            </div>

            {/* Accounting WAC12 */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-purple-700 mb-4">Accounting WAC12</h3>
              <p className="text-gray-700 mb-4">
                Complete accounting preparation with formulas and calculations.
              </p>
              <div className="space-y-2 mb-6 text-sm text-gray-600">
                <p>✓ Section A: 55-mark questions</p>
                <p>✓ Section B: 30-mark questions</p>
                <p>✓ All formulas listed</p>
                <p>✓ Marking scheme included</p>
              </div>
              <Link href="/accounting" className="btn-primary w-full text-center">
                Start Accounting
              </Link>
            </div>

            {/* ICT 9626 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-green-700 mb-4">ICT 9626</h3>
              <p className="text-gray-700 mb-4">
                Theory and practical ICT skills for exam success.
              </p>
              <div className="space-y-2 mb-6 text-sm text-gray-600">
                <p>✓ Paper 3: Theory MCQs</p>
                <p>✓ Paper 4: Practical questions</p>
                <p>✓ Source files included</p>
                <p>✓ 6+ question types</p>
              </div>
              <Link href="/ict" className="btn-primary w-full text-center">
                Start ICT
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Excel?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Start with your first study tip or jump into practice quizzes. Your AI tutor is available 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/business" className="btn-primary">
              Explore Study Tips
            </Link>
            <Link href="/chat" className="btn-secondary">
              Chat with AI
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

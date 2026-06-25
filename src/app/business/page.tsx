'use client';

import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { BookOpen, CheckCircle, HelpCircle } from 'lucide-react';

export default function BusinessPage() {
  const papers = [
    {
      name: 'Paper 3',
      marks: 'Questions: 8-marks & 12-marks',
      description: 'Theory & calculations with case studies',
      link: '/business/paper3',
      color: 'blue',
    },
    {
      name: 'Paper 4',
      marks: '20-marks per question',
      description: 'Theory questions only with case studies',
      link: '/business/paper4',
      color: 'purple',
    },
  ];

  const topics = [
    'Marketing',
    'Operations',
    'Finance & Accounting',
    'Human Resources',
    'Strategic Analysis',
  ];

  return (
    <>
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-6 text-blue-700">Business 9609</h1>
        <p className="text-xl text-gray-600 mb-12">
          Master Business concepts with comprehensive study tips, unlimited practice quizzes, and AI-powered assistance.
        </p>

        {/* Paper Selection */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Choose Your Paper</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {papers.map((paper) => (
              <div
                key={paper.name}
                className={`card bg-gradient-to-br ${
                  paper.color === 'blue'
                    ? 'from-blue-50 to-blue-100 border-2 border-blue-300'
                    : 'from-purple-50 to-purple-100 border-2 border-purple-300'
                }`}
              >
                <h3 className={`text-2xl font-bold mb-2 ${
                  paper.color === 'blue' ? 'text-blue-700' : 'text-purple-700'
                }`}>
                  {paper.name}
                </h3>
                <p className="text-gray-700 font-semibold mb-2">{paper.marks}</p>
                <p className="text-gray-600 mb-6">{paper.description}</p>
                <div className="space-y-2">
                  <Link
                    href={`${paper.link}/study-tips`}
                    className="block btn-primary text-center mb-2"
                  >
                    📚 Study Tips
                  </Link>
                  <Link
                    href={`${paper.link}/quiz`}
                    className="block btn-secondary text-center"
                  >
                    ✏️ Practice Quiz
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Topics Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Topics Covered</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {topics.map((topic) => (
              <div key={topic} className="card flex items-center">
                <CheckCircle className="text-green-600 mr-4 flex-shrink-0" size={24} />
                <span className="text-lg font-semibold">{topic}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-8">What You'll Get</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start">
              <BookOpen className="text-blue-600 mr-4 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-semibold mb-2">Detailed Study Tips</h3>
                <p className="text-gray-600 text-sm">
                  Knowledge, Application, Analysis & Evaluation explanations with past paper examples.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="text-green-600 mr-4 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-semibold mb-2">Automatic Marking</h3>
                <p className="text-gray-600 text-sm">
                  Get instant feedback on quiz answers using actual marking schemes.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <HelpCircle className="text-purple-600 mr-4 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-semibold mb-2">AI Assistance</h3>
                <p className="text-gray-600 text-sm">
                  Ask doubts in chat for instant expert explanations.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

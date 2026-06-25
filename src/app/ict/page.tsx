'use client';

import Navigation from '@/components/Navigation';
import Link from 'next/link';

export default function ICTPage() {
  return (
    <>
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-6 text-green-700">ICT 9626</h1>
        <p className="text-xl text-gray-600 mb-12">
          Master ICT theory and practical skills with comprehensive lectures and hands-on practice.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="card border-2 border-green-300 bg-gradient-to-br from-green-50 to-green-100">
            <h2 className="text-2xl font-bold text-green-700 mb-4">Paper 3 - Theory</h2>
            <p className="text-gray-700 mb-6">Multiple choice questions covering all theory topics from 2027 syllabus.</p>
            <div className="space-y-2 mb-6">
              <Link href="/ict/paper3" className="block btn-primary">
                📚 Theory Lectures
              </Link>
              <Link href="/ict/paper3/quiz" className="block btn-secondary">
                ❓ Practice MCQs
              </Link>
            </div>
          </div>

          <div className="card border-2 border-green-300 bg-gradient-to-br from-green-50 to-green-100">
            <h2 className="text-2xl font-bold text-green-700 mb-4">Paper 4 - Practical</h2>
            <p className="text-gray-700 mb-6">Practical questions with source files and real-world scenarios.</p>
            <div className="space-y-2 mb-6">
              <Link href="/ict/paper4" className="block btn-primary">
                💻 Practical Guide
              </Link>
              <Link href="/ict/paper4/quiz" className="block btn-secondary">
                ⚙️ Practice Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

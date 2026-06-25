'use client';

import Navigation from '@/components/Navigation';
import Link from 'next/link';

export default function AccountingPage() {
  return (
    <>
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-6 text-purple-700">WAC12 Accounting Unit 2</h1>
        <p className="text-xl text-gray-600 mb-12">
          Complete accounting preparation with all formulas, practice questions, and marking schemes.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="card border-2 border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100">
            <h2 className="text-2xl font-bold text-purple-700 mb-4">Section A - 55 Marks</h2>
            <p className="text-gray-700 mb-6">2 mandatory questions. Each covers comprehensive accounting scenarios.</p>
            <div className="space-y-2 mb-6">
              <Link href="/accounting/study-tips" className="block btn-primary">
                📚 Study Tips & Formulas
              </Link>
              <Link href="/accounting/quiz" className="block btn-secondary">
                ✏️ Practice Questions
              </Link>
            </div>
          </div>

          <div className="card border-2 border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100">
            <h2 className="text-2xl font-bold text-purple-700 mb-4">Section B - 30 Marks</h2>
            <p className="text-gray-700 mb-6">Choose 3 out of 4 optional questions. Flexible question selection.</p>
            <div className="space-y-2 mb-6">
              <Link href="/accounting/study-tips" className="block btn-primary">
                📚 Study Tips & Formulas
              </Link>
              <Link href="/accounting/quiz" className="block btn-secondary">
                ✏️ Practice Questions
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-4">Key Resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold mb-2">📋 All Formulas</h3>
              <p className="text-sm text-gray-600">Complete formula list from 2027 syllabus</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold mb-2">💡 Flashcards</h3>
              <p className="text-sm text-gray-600">Common theory questions with answers</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold mb-2">✅ Marking Schemes</h3>
              <p className="text-sm text-gray-600">Official unit 2 marking guidelines</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

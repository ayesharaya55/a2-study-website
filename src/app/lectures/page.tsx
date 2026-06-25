'use client';

import Navigation from '@/components/Navigation';
import { useState } from 'react';
import { Play, Volume2 } from 'lucide-react';

const lectures = [
  {
    id: 1,
    subject: 'Business 9609',
    topic: 'Marketing Strategies',
    title: 'Understanding Market Segmentation',
    duration: '15 min',
    formats: ['text', 'audio'],
  },
  {
    id: 2,
    subject: 'Accounting WAC12',
    topic: 'Cost Accounting',
    title: 'Break-Even Analysis Explained',
    duration: '12 min',
    formats: ['text', 'audio'],
  },
  {
    id: 3,
    subject: 'ICT 9626',
    topic: 'Database Design',
    title: 'Normalization and Database Architecture',
    duration: '20 min',
    formats: ['text', 'audio'],
  },
];

export default function LecturesPage() {
  const [selectedFormat, setSelectedFormat] = useState<'text' | 'audio'>('text');
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <>
      <Navigation />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-2 text-indigo-700">AI Lectures</h1>
        <p className="text-gray-600 mb-8">Comprehensive lectures on all topics. Choose text or audio format and ask questions anytime.</p>

        {/* Format Selection */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setSelectedFormat('text')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              selectedFormat === 'text'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            📖 Text Lectures
          </button>
          <button
            onClick={() => setSelectedFormat('audio')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              selectedFormat === 'audio'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            🎧 Audio Lectures
          </button>
        </div>

        {/* Lectures Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {lectures.map((lecture) => (
            <div key={lecture.id} className="card">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-xs font-semibold text-gray-500 uppercase">{lecture.subject}</span>
                  <h3 className="text-xl font-bold text-gray-900">{lecture.title}</h3>
                </div>
                <span className="text-xs text-gray-500">{lecture.duration}</span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{lecture.topic}</p>

              <div className="flex gap-2">
                <button
                  onClick={() => setPlaying(playing === lecture.id ? null : lecture.id)}
                  className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  {selectedFormat === 'text' ? (
                    <>
                      <Play size={18} /> Read
                    </>
                  ) : (
                    <>
                      <Volume2 size={18} />
                      {playing === lecture.id ? 'Playing...' : 'Listen'}
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Doubt Chat Section */}
        <div className="mt-16 bg-indigo-50 rounded-xl p-8 border-2 border-indigo-300">
          <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-gray-700 mb-6">
            Ask your doubts in the integrated chat. Our AI tutor will provide detailed explanations tailored to your understanding level.
          </p>
          <a href="/chat" className="btn-primary">
            Open Chat
          </a>
        </div>
      </div>
    </>
  );
}

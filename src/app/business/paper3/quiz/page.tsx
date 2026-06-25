'use client';

import Navigation from '@/components/Navigation';
import { useState } from 'react';
import { Send, FileText, CheckCircle, AlertCircle } from 'lucide-react';

interface QuizQuestion {
  id: string;
  question: string;
  marks: number;
  type: 'knowledge' | 'application' | 'analysis' | 'evaluation';
  caseStudy: string;
}

const sampleQuestion: QuizQuestion = {
  id: '1',
  question: 'Calculate the break-even point for ABC Company and recommend a pricing strategy. Justify your recommendation.',
  marks: 12,
  type: 'application',
  caseStudy: `ABC Company manufactures smartphones. 
Fixed Costs: $500,000 per year
Variable Cost per Unit: $200
Current Selling Price: $450
Current Sales Volume: 2,000 units per month
Market Analysis: Competitors charge $400-$500. Market is price-sensitive with elasticity of -1.5.`,
};

export default function Paper3Quiz() {
  const [currentQuestion] = useState<QuizQuestion>(sampleQuestion);
  const [answers, setAnswers] = useState({
    knowledge: '',
    application: '',
    analysis: '',
    evaluation: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: keyof typeof answers, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const mockFeedback = {
        knowledge: {
          earned: 2,
          max: 3,
          feedback: 'Good definition, but could be more context-specific to ABC Company.',
        },
        application: {
          earned: 3,
          max: 4,
          feedback: 'Excellent use of case study data. Break-even calculation is correct.',
        },
        analysis: {
          earned: 2,
          max: 3,
          feedback: 'You compared strategies but missed discussing competitor reactions.',
        },
        evaluation: {
          earned: 1,
          max: 2,
          feedback: 'Recommendation needs stronger justification based on company constraints.',
        },
      };

      setFeedback(mockFeedback);
      setSubmitted(true);
    } finally {
      setIsLoading(false);
    }
  };

  const totalEarned = feedback
    ? Object.values(feedback).reduce((sum: number, item: any) => sum + item.earned, 0)
    : 0;
  const totalMarks = currentQuestion.marks;

  return (
    <>
      <Navigation />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-700 mb-2">Paper 3 Practice Quiz</h1>
          <div className="flex gap-4 mb-4">
            <span className="badge badge-warning">{currentQuestion.marks} marks</span>
            <span className="badge badge-success">Sample Question</span>
          </div>
        </div>

        {/* Case Study */}
        <div className="bg-amber-50 border-l-4 border-amber-400 p-6 mb-8 rounded-r">
          <h2 className="font-bold text-amber-900 mb-3 flex items-center">
            <FileText className="mr-2" size={20} />
            Case Study
          </h2>
          <p className="text-amber-900 whitespace-pre-line font-mono text-sm">
            {currentQuestion.caseStudy}
          </p>
        </div>

        {/* Question */}
        <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8 rounded-r">
          <h2 className="text-xl font-bold text-blue-900 mb-4">{currentQuestion.question}</h2>
        </div>

        {/* Answer Input */}
        {!submitted ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                🧠 Knowledge Point (2-3 marks)
              </label>
              <textarea
                value={answers.knowledge}
                onChange={(e) => handleInputChange('knowledge', e.target.value)}
                className="input-field h-24"
                placeholder="Provide key definitions and concepts relevant to the question..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                💼 Application Point (3-4 marks)
              </label>
              <textarea
                value={answers.application}
                onChange={(e) => handleInputChange('application', e.target.value)}
                className="input-field h-24"
                placeholder="Apply concepts to ABC Company using specific data from case study..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                🔍 Analysis Point (3-4 marks)
              </label>
              <textarea
                value={answers.analysis}
                onChange={(e) => handleInputChange('analysis', e.target.value)}
                className="input-field h-24"
                placeholder="Break down relationships, compare scenarios, examine consequences..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                ⭐ Evaluation Point (2-3 marks)
              </label>
              <textarea
                value={answers.evaluation}
                onChange={(e) => handleInputChange('evaluation', e.target.value)}
                className="input-field h-24"
                placeholder="Justify recommendations, acknowledge limitations, consider alternatives..."
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="btn-primary w-full flex items-center justify-center"
            >
              <Send size={20} className="mr-2" />
              {isLoading ? 'Marking...' : 'Submit Answer'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Overall Score */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-400 rounded-xl p-8">
              <div className="text-center mb-4">
                <div className="text-5xl font-bold text-green-600 mb-2">
                  {totalEarned}/{totalMarks}
                </div>
                <p className="text-xl font-semibold text-gray-700">Great effort! Keep practicing.</p>
              </div>
            </div>

            {/* Detailed Feedback */}
            <div className="space-y-4">
              {Object.entries(feedback).map(([key, item]: [string, any]) => (
                <div key={key} className="bg-white border-l-4 border-blue-400 p-6 rounded-r">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900 capitalize">{key} Point</h3>
                    <span className="text-lg font-bold text-blue-600">
                      {item.earned}/{item.max}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm mb-3">{item.feedback}</p>
                  <div className="flex gap-2">
                    {item.earned === item.max ? (
                      <span className="text-green-600 font-semibold flex items-center">
                        <CheckCircle size={16} className="mr-1" /> Well done!
                      </span>
                    ) : (
                      <span className="text-amber-600 font-semibold flex items-center">
                        <AlertCircle size={16} className="mr-1" /> Room for improvement
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Next Steps */}
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="font-bold mb-4">📚 Improvements</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>✓ Review formulas for break-even calculations</li>
                <li>✓ Practice comparing pricing strategies with competitor analysis</li>
                <li>✓ Work on justifying business recommendations with clear reasoning</li>
              </ul>
              <button className="btn-secondary mt-6 w-full">Try Another Question</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

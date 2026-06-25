# A2 Study Website - Complete Learning Platform

A comprehensive, AI-powered study platform for Cambridge A2 subjects: **Business 9609**, **WAC12 Accounting**, and **ICT 9626**.

## 🎯 Features

### Study Tips
- **Business 9609**: Detailed explanations on Knowledge, Application, Analysis & Evaluation for Papers 3 & 4
- **WAC12 Accounting**: All formulas, flashcards, calculation tips & tricks, theory questions
- **ICT 9626**: Mini-lectures for Paper 3 theory, practical topics for Paper 4

### Practice Quizzes
- **Business**: Separate sections for Paper 3 (8-mark & 12-mark) and Paper 4 (20-mark) with case studies
- **Accounting**: Pre-formatted tables for calculations, marking against actual schemes
- **ICT**: Paper 3 MCQs, Paper 4 practical questions with source files
- AI-generated unlimited questions
- Automated marking with improvements

### AI Features
- **Chat AI**: Real-time assistance, file uploads, powered by Groq API (FREE)
- **AI Lectures**: Text & audio-based lectures, doubt clarification
- **Question Generation**: Unlimited practice questions via AI

### Technical Stack
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Backend**: Express.js (Node.js)
- **Database**: Firebase
- **AI**: Groq API (Free - 10,000 calls/day)
- **Authentication**: Firebase Auth

## 📁 Project Structure

```
a2-study-website/
├── public/                          # Static assets
├── src/
│   ├── app/                        # Next.js app directory
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Landing page
│   │   ├── (subjects)/
│   │   │   ├── business/           # Business 9609
│   │   │   ├── accounting/         # WAC12 Accounting
│   │   │   └── ict/                # ICT 9626
│   │   ├── chat/                   # AI Chat page
│   │   ├── lectures/               # AI Lectures page
│   │   └── quiz/                   # Practice Quizzes
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ChatBox.tsx
│   │   ├── QuizCard.tsx
│   │   └── StudyTipCard.tsx
��   ├── lib/
│   │   ├── groqClient.ts           # Groq API client
│   │   ├── firebase.ts             # Firebase config
│   │   ├── storage.ts              # Data management
│   │   └── utils.ts                # Helper functions
│   ├── hooks/
│   │   ├── useChat.ts
│   │   ├── useQuiz.ts
│   │   └── useLectures.ts
│   ├── types/
│   │   ├── index.ts                # TypeScript interfaces
│   │   └── subjects.ts
│   ├── data/
│   │   ├── business/               # Business content
│   │   ├── accounting/             # Accounting content
│   │   └── ict/                    # ICT content
│   └── styles/
│       └── globals.css
├── api/                            # API routes
│   ├── chat/route.ts
│   ├── quiz/route.ts
│   ├── lectures/route.ts
│   └── upload/route.ts
├── .env.local                      # Environment variables
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Groq API Key (free from https://console.groq.com)
- Firebase Project

### Installation

```bash
# Clone repository
git clone https://github.com/ayesharaya55/a2-study-website.git
cd a2-study-website

# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local

# Add your API keys:
# GROQ_API_KEY=your_groq_key
# FIREBASE_PROJECT_ID=your_firebase_project
# FIREBASE_PRIVATE_KEY=your_firebase_key
# FIREBASE_CLIENT_EMAIL=your_firebase_email

# Run development server
npm run dev
```

Visit `http://localhost:3000`

## 📚 Subjects Overview

### Business 9609 (2027 Syllabus)
- **Paper 3**: 8-mark and 12-mark questions with case studies
- **Paper 4**: 20-mark questions (theory only) with case studies
- Study tips include past paper examples (Feb/March 2026)
- Topics: Marketing, Operations, Finance, Human Resources, etc.

### WAC12 Accounting Unit 2
- **Section A**: 2 mandatory 55-mark questions
- **Section B**: Choose 3 out of 4 optional 30-mark questions
- Includes source booklet with financial data
- All formulas from 2027 syllabus
- Common theory questions & flashcards

### ICT 9626 (2027 Syllabus)
- **Paper 3**: Theory (mini text-based lectures)
- **Paper 4**: Practical topics with actual source files
- 6+ types of questions per topic with examples

## 🤖 AI Features

### Groq API Integration (FREE)
- **10,000 API calls per day** (more than enough)
- Llama-2 model (open-source, fast)
- No cost for learning purposes
- Instant responses

### Chat AI
- Upload files (PDFs, images, documents)
- Real-time responses
- Context-aware answers based on uploaded material

### AI Lectures
- Text-based lectures with formatting
- Audio lecture generation
- Ask doubts in integrated chat

### Question Generation
- Unlimited practice questions
- AI-generated based on topic & difficulty
- Automatic marking

## 📝 Study Tips Format

### Knowledge Points
Answering the question, not just defining keywords

### Application Points
Real-world examples and scenarios from case studies

### Analysis Points
Breaking down concepts and relationships

### Evaluation Points
Critical thinking and comparative discussions

## ✅ Testing & Quality

- No bugs policy: All features tested before deployment
- Automated error handling
- Real-time bug fixes
- User-friendly error messages

## 🔐 Privacy & Security

- Firebase authentication
- Secure file uploads
- No data storage on Groq servers
- HTTPS enforced

## 📞 Support

For issues or feature requests, create a GitHub issue.

## 📄 License

MIT License - See LICENSE file

---

**Built with ❤️ for A2 students**

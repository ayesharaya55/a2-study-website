'use client';

import Navigation from '@/components/Navigation';
import ReactMarkdown from 'react-markdown';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const studyTipsMarkdown = `
# Business 9609 - Paper 3 Study Tips

## 📋 Overview

Paper 3 consists of:
- **8-mark questions**: Knowledge + Application
- **12-mark questions**: Knowledge + Application + Analysis  
- **Case Study questions**: Real-world scenarios with integrated learning

## 🎯 How to Structure Answers

### Knowledge Points (K) - 2-3 marks

**What it means**: Answer the specific question being asked, not just define keywords.

**Key principles**:
- Use context from the case study
- Reference specific theories, frameworks, or models
- Avoid generic definitions

**Example**:
❌ Wrong: "Break-even point is where revenue equals total costs"
✅ Correct: "Break-even point for XYZ Company would be 5,000 units because at this level, their revenue of $500,000 (5,000 × $100) equals their total costs of $200,000 fixed costs + $300,000 variable costs (5,000 × $60)."

### Application Points (App) - 3-4 marks

**What it means**: Apply concepts to the specific business context.

**Key principles**:
- Use actual data from case studies
- Reference specific business situations mentioned
- Show calculations where relevant
- Link theory to practice

**Example**:
"Given that ABC Company has fixed costs of $50,000 and contribution per unit of $20, they need to sell 2,500 units to break even. Since their current production is only 2,000 units, they are below break-even and will make a loss."

### Analysis Points (An) - 3-4 marks

**What it means**: Break down relationships and explore consequences.

**Key principles**:
- Compare scenarios (this vs. that)
- Examine cause and effect
- Consider multiple perspectives
- Develop arguments with evidence

**Example**:
"While penetration pricing gives ABC a competitive advantage against existing players who charge $50, this strategy is riskier than cost-plus pricing because (1) it reduces short-term profit margins from 40% to 25%, affecting cash flow for expansion, and (2) competitors may retaliate with price wars, eroding margins further. However, the market share gains (estimated at 15% increase) justify this risk."

### Evaluation Points (Ev) - 2-3 marks

**What it means**: Critical thinking, justified recommendations, and acknowledged limitations.

**Key principles**:
- Justify recommendations
- Acknowledge limitations or context
- Discuss realistic constraints
- Consider alternative viewpoints fairly

**Example**:
"Overall, penetration pricing is the best strategy because the long-term growth benefits outweigh short-term margin reduction. However, this recommendation assumes (1) competitors don't retaliate excessively, (2) demand is sufficiently price-elastic, and (3) the company can maintain quality at lower prices. If any of these assumptions fail, cost-plus pricing would be safer."

---

## 📊 Marketing Topic - 6+ Question Types

### Question Type 1: Market Research Analysis

**Common Question Pattern**: "Evaluate the usefulness of primary research for ABC Company's new product launch."

**K Points**:
- Define primary research (data collected directly)
- Define secondary research (existing data)
- Explain types: questionnaires, focus groups, observations

**App Points**:
- Identify ABC's target market characteristics
- Suggest specific research methods suitable for their product
- Link to their market conditions

**An Points**:
- Compare primary vs. secondary research for this context
- Discuss reliability and validity
- Consider time and cost implications

**Ev Points**:
- Justify why primary research is/isn't most useful
- Acknowledge when secondary might be better
- Consider practical constraints

### Question Type 2: Pricing Strategy

**Common Question Pattern**: "Calculate and justify an appropriate pricing strategy for ABC Company's new laptop."

**K Points**:
- Define pricing strategies (penetration, skimming, cost-plus, competitive)
- Explain elasticity of demand concepts

**App Points**:
- Calculate break-even price from given costs
- Calculate suggested prices using different methods
- Reference market conditions from case study

**An Points**:
- Compare strategies: penetration vs. skimming
- Analyze competitor pricing and market positioning
- Consider product lifecycle stage

**Ev Points**:
- Recommend best strategy with clear justification
- Acknowledge assumptions made
- Discuss risks of different approaches

### Question Type 3: Product Development

### Question Type 4: Promotional Campaigns

### Question Type 5: Distribution Channels

### Question Type 6: Customer Segmentation

---

## 💰 Finance & Accounting - 6+ Question Types

### Question Type 1: Break-Even Analysis

**Formulas You Need**:
- Break-Even Point (units) = Fixed Costs ÷ Contribution per Unit
- Break-Even Point ($) = Fixed Costs ÷ Contribution Ratio
- Contribution per Unit = Selling Price - Variable Cost per Unit
- Contribution Ratio = Contribution ÷ Sales

**Typical Question**: "ABC Company has fixed costs of $200,000, variable costs of $30 per unit, and sells at $80. Calculate break-even point and interpret the result."

**Model Answer**:

K: "Break-even point is where total revenue equals total costs, resulting in zero profit or loss. It shows the minimum sales needed to avoid losses."

App: "For ABC Company:
- Contribution per unit = $80 - $30 = $50
- Break-even point = $200,000 ÷ $50 = 4,000 units
- At 4,000 units, revenue = 4,000 × $80 = $320,000
- Total costs = $200,000 + (4,000 × $30) = $320,000"

An: "Currently, ABC sells 5,000 units monthly. They are 1,000 units above break-even, generating profit of $50,000 (1,000 × $50). If demand drops by 20% to 4,000 units, they'll make zero profit. If it drops below 4,000, they'll make losses."

Ev: "The break-even point of 4,000 units is achievable since it's below current sales of 5,000 units. However, ABC should aim for at least 5,000 units to maintain healthy profit margins. The company should focus on minimizing variable costs or increasing selling price to reduce the break-even point further."

---

## 🏢 Operations - 6+ Question Types

### Question Type 1: Production Methods
### Question Type 2: Quality Control
### Question Type 3: Supply Chain Management
### Question Type 4: Capacity Planning
### Question Type 5: Lean Production
### Question Type 6: Technology Implementation

---

## 👥 Human Resources - 6+ Question Types

### Question Type 1: Motivation Theories
### Question Type 2: Recruitment Strategy
### Question Type 3: Training Programs
### Question Type 4: Organizational Structure
### Question Type 5: Conflict Resolution
### Question Type 6: Performance Management
`;

export default function Paper3StudyTips() {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    overview: true,
    structure: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <>
      <Navigation />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-blue-700">Paper 3 Study Tips</h1>
          <span className="badge badge-warning">Updated: June 2026</span>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
          <p className="text-blue-900">
            💡 <strong>Pro Tip:</strong> These study tips are based on actual past papers and cover all question types likely to appear in your exam.
          </p>
        </div>

        <div className="prose prose-lg max-w-none markdown-content">
          <ReactMarkdown>{studyTipsMarkdown}</ReactMarkdown>
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">Next Steps</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">📝 Practice</h3>
              <p className="text-gray-700 mb-4">Test your understanding with Paper 3 practice quizzes.</p>
              <a href="/business/paper3/quiz" className="btn-primary">
                Start Quiz
              </a>
            </div>
            <div>
              <h3 className="font-semibold mb-2">💬 Get Help</h3>
              <p className="text-gray-700 mb-4">Ask AI tutor questions about any topic.</p>
              <a href="/chat" className="btn-secondary">
                Chat Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

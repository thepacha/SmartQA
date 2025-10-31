# SmartQA - AI-Powered Quality Assurance Platform

A modern SaaS platform for quality assurance of customer interactions, powered by AI.

## Features

### 🎯 Dashboard
- High-level KPIs (Total Interactions, Average Score, Pass Rate, Active Coaching)
- Real-time performance metrics
- Quick access to recent interactions

### 💬 Interactions Management
- Complete list of all calls and chats
- Advanced filtering by type, status, and search
- AI-generated quality scores for each interaction

### 📋 Interaction Detail View
The core feature that showcases:
- **Full Conversation Transcript**: Complete view of the customer-agent conversation
- **AI-Powered QA Scorecard**: Comprehensive evaluation based on customizable criteria
- **Transparent Scoring**: Each scorecard item displays:
  - AI's Pass/Fail assessment
  - Detailed reasoning behind the score
  - Exact quotes from the transcript as evidence
- **Manual QA Acceleration**: Human auditors can easily override AI suggestions
- **Category-based Evaluation**: Organized by Opening, Empathy, Problem Solving, Resolution, Closing, and Compliance

### 📊 Scorecards
- Manage multiple QA rubrics
- Customizable categories and criteria
- Track usage statistics
- Create, edit, duplicate, and delete scorecards

### 🎓 Coaching Plans
- Monitor agent development programs
- Track active, pending, and completed coaching plans
- View focus areas for improvement
- Progress tracking with session completion metrics
- Trend indicators (improving/declining/stable)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SmartQA
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
SmartQA/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Dashboard
│   ├── interactions/        # Interactions list and detail
│   ├── scorecards/          # Scorecard management
│   ├── coaching/            # Coaching plans
│   ├── analytics/           # Analytics (placeholder)
│   ├── settings/            # Settings (placeholder)
│   ├── layout.tsx           # Root layout with sidebar
│   └── globals.css          # Global styles
├── components/              # Reusable React components
│   ├── Sidebar.tsx          # Navigation sidebar
│   └── Card.tsx             # Card components
├── lib/                     # Utility functions and data
│   ├── utils.ts             # Helper functions
│   └── data.ts              # Sample data
└── public/                  # Static assets
```

## Key Features Explained

### Transparent AI Scoring

Each QA criterion evaluated by AI includes:
- **AI Assessment**: Initial pass/fail determination
- **Reasoning**: Detailed explanation of why the AI made this decision
- **Evidence**: Direct quotes from the transcript supporting the assessment
- **Manual Override**: Human auditors can change the AI's assessment

### Manual QA Acceleration

The platform accelerates manual QA processes by:
1. AI automatically reviews 100% of interactions
2. Human auditors review AI assessments and can override when needed
3. This hybrid approach ensures quality while dramatically reducing review time

### Coaching Intelligence

The system automatically identifies agents who need coaching based on:
- Consistent failures in specific criteria
- Overall performance trends
- Category-specific weaknesses

## Sample Data

The application includes comprehensive sample data demonstrating:
- 5 sample interactions (calls and chats)
- Complete conversation transcripts
- Detailed AI-evaluated scorecards
- Multiple scorecard templates
- Active, pending, and completed coaching plans

## Development

### Build for Production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Future Enhancements

- Real-time AI evaluation integration
- Advanced analytics and reporting
- Custom scorecard builder UI
- Agent performance dashboards
- Export functionality for reports
- Integration with CRM systems
- Voice call transcription service
- Multi-language support

## License

This project is proprietary software.

## Support

For support, please contact your system administrator.

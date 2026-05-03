# VoteFlow Learn – Transparent Election Education System

An interactive learning application built with Next.js that helps users understand election processes, timelines, and internal transparency through structured modules and guided UI.

## 🎯 Project Overview

VoteFlow Learn is a production-quality web application designed to educate users about elections through:

- **Interactive Learning Modules** - Structured, step-by-step learning paths
- **Visual Timeline** - Complete election lifecycle visualization
- **AI Assistant** - Powered by Google Gemini for answering questions
- **System Transparency** - Behind-the-scenes view of election processes
- **Security Focus** - Trust-building through transparent processes

## 🏗️ Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Strict mode for type safety
- **Tailwind CSS** - Utility-first styling
- **Radix UI** - Accessible component primitives
- **Google Gemini API** - AI-powered Q&A
- **Vitest** - Unit testing framework
- **Zod** - Input validation and sanitization

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Google Gemini API Key

### Installation

1. **Clone and navigate to project**
   ```bash
   cd VoteFlow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
VoteFlow/
├── app/
│   ├── page.tsx                 # Home page
│   ├── learn/page.tsx          # Learning path selector
│   ├── module/[id]/page.tsx    # Individual module view
│   ├── timeline/page.tsx       # Timeline view
│   ├── assistant/page.tsx      # AI assistant
│   ├── layout.tsx              # Root layout with header/footer
│   └── globals.css             # Global styles
├── components/
│   ├── ProgressBar.tsx         # Progress tracking
│   ├── StepList.tsx            # Expandable step list
│   ├── SystemTrace.tsx         # System flow visualization
│   ├── DoubtBox.tsx            # FAQ accordion
│   ├── TabsSection.tsx         # Radix UI tabs wrapper
│   ├── TimelineNode.tsx        # Timeline item
│   └── ModuleCard.tsx          # Module preview card
├── lib/
│   ├── modules.ts              # Module data and utilities
│   ├── timeline.ts             # Timeline data and utilities
│   ├── gemini.ts               # Gemini API integration
│   └── validation.ts           # Input validation (Zod)
├── types/
│   └── module.ts               # TypeScript type definitions
├── tests/
│   ├── module.test.ts          # Module tests
│   ├── timeline.test.ts        # Timeline tests
│   └── validation.test.ts      # Validation tests
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.ts          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── vitest.config.ts            # Vitest configuration
```

## 🧠 Key Features

### 1. Structured Learning Modules (6 total)

- **Introduction** - What elections are and why transparency matters
- **Voter Eligibility** - Who can vote
- **Voter Registration** - How to register
- **Voting Process** - Step-by-step voting guide
- **Vote Counting & Results** - How results are announced
- **System Transparency** - How fairness is ensured

### 2. Interactive Timeline

Visual representation of the complete election lifecycle with 8 key stages:
- Election Announcement → Voter Registration → Nomination → Campaign
- Campaign Silence → Voting Day → Counting → Results Declaration

### 3. AI Assistant

- Powered by Google Gemini API
- Answers election-related questions
- Suggests related learning modules
- Input validation and sanitization

### 4. Components & UI

All components are built with accessibility in mind:
- ARIA labels and semantic HTML
- Keyboard navigation support
- High contrast colors
- Screen reader friendly

## 🔐 Security & Validation

- **Input Sanitization** - Zod validation and HTML tag removal
- **XSS Prevention** - Safe HTML rendering
- **No Personal Data** - No user data storage
- **API Safety** - Gemini prompts are carefully constrained

## 🧪 Testing

Run tests with:

```bash
npm test
```

Tests include:
- Module loading and navigation
- Timeline ordering and properties
- Input validation and sanitization
- Edge case handling

## 📖 Usage Examples

### View a Module

Navigate to `/module/voting` to see the voting process module with:
- Numbered, expandable steps
- Behind-the-scenes system flow
- Safety features explanation
- Common doubts FAQ

### Interactive Timeline

Visit `/timeline` to see the complete election cycle with expandable nodes showing both user and system perspectives.

### Ask Questions

Go to `/assistant` to ask questions about elections. The AI will:
- Provide a concise answer (2-3 sentences)
- Suggest a related learning module
- Maintain factual accuracy

## 🌐 Environment Variables

Create `.env.local` file with:

```env
# Required - Get from Google AI Studio (https://aistudio.google.com)
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here

# Optional - Firebase setup if needed
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_key_here
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id_here
```

### How to Get Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com)
2. Click "Get API Key"
3. Create a new API key
4. Copy the key to `.env.local`

## 📊 How to Get Each Credential

### Gemini API Key

- **Where**: https://aistudio.google.com
- **Steps**:
  1. Sign in with Google account
  2. Click "Get API Key" in left sidebar
  3. Click "Create API Key"
  4. Copy the generated key

### Firebase (Optional)

- **Where**: https://console.firebase.google.com
- **Steps**:
  1. Create new project
  2. Go to Project Settings
  3. Copy API Key and Project ID

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Docker

```bash
docker build -t voteflow-learn .
docker run -p 3000:3000 -e NEXT_PUBLIC_GEMINI_API_KEY=your_key voteflow-learn
```

## 📊 Performance

- Static data (no database required)
- Lazy component loading
- Optimized images
- CSS-in-JS with Tailwind
- API calls only on demand

## ♿ Accessibility

- WCAG 2.1 Level AA compliant
- Keyboard navigation throughout
- Screen reader tested
- High contrast theme
- Semantic HTML structure

## 🔍 Code Quality

- TypeScript strict mode
- ESLint configured
- Test coverage for critical paths
- No unused code
- Clean component architecture

## 🤝 Contributing

This is an educational project. Feel free to fork and enhance!

## 📝 License

MIT License - feel free to use for educational purposes

## 💡 Future Enhancements

- Multi-language support
- Mobile app version
- Analytics integration
- Additional learning paths
- Video tutorials
- Interactive simulations

## 📞 Support

For issues or questions, please refer to the documentation or check the test files for usage examples.

---

**Built with ❤️ for democratic transparency**
# voteflow

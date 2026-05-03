# VoteFlow Learn - Complete Setup Guide

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Environment Variables](#environment-variables)
3. [How to Get Credentials](#how-to-get-credentials)
4. [Development](#development)
5. [Testing](#testing)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Create `.env.local` file

```bash
# Copy the example
cp .env.example .env.local

# Edit and add your Gemini API key
# Use any text editor to add: GEMINI_API_KEY=your_server_side_key_here
```

### 3. Run Development Server

```bash
npm run dev
```

Navigate to `http://localhost:3000` in your browser.

---

## 🔑 Environment Variables

### Required Variables

```env
# Google Gemini API (REQUIRED)
# This is a server-side secret used by the AI assistant
# Do NOT prefix with NEXT_PUBLIC_ — keep it private
GEMINI_API_KEY=paste_your_server_side_key_here
```

### Optional Variables

```env
# Firebase (Optional - only if you want analytics/logging)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_key
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
```

**Note**: The `NEXT_PUBLIC_` prefix exposes variables to the browser. Do NOT expose secrets. Use `GEMINI_API_KEY` as a server-only environment variable and never commit it to source control.

---

## 📖 How to Get Each Credential

### 🤖 Google Gemini API Key (REQUIRED)

**Step 1: Go to Google AI Studio**
- Visit: https://aistudio.google.com
- Sign in with your Google account

**Step 2: Create API Key**
- Click "Get API Key" in the left sidebar
- Click "Create API Key in new project"
- Wait for the project to be created
- You'll see a modal with your new API key

**Step 3: Copy the Key**
- Click "Copy" button next to your key
- Paste it into `.env.local`:
  ```
  NEXT_PUBLIC_GEMINI_API_KEY=AIzaSy...rest_of_your_key
  ```

**Step 4: Verify**
- Run `npm run dev`
- Go to `/assistant`
- Try asking a question
- If it works, you're good!

**Troubleshooting Gemini API:**
- ❌ Error: "API key not configured" → Add key to `.env.local` and restart dev server
- ❌ Error: "Unauthorized" → Key is invalid, double-check copy-paste
- ❌ Error: "Rate limit exceeded" → You've hit free tier limits, upgrade plan
- ✅ Success: You get a text response to your question

---

### 🔥 Firebase (OPTIONAL - Only for logging/analytics)

**Step 1: Create Firebase Project**
- Visit: https://console.firebase.google.com
- Click "Add project"
- Enter project name, agree to terms
- Click "Create project"

**Step 2: Get Credentials**
- Go to "Project settings" (gear icon)
- Click "General" tab
- Scroll down to "Your apps" section
- Click "Add app" and select "Web"
- Copy the config object

**Step 3: Add to `.env.local`**
```
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
```

**Note**: Firebase integration is OPTIONAL. The app works perfectly without it. This is only needed if you want to log user interactions.

---

## 🛠️ Development

### Run Development Server
```bash
npm run dev
```
Server starts at `http://localhost:3000`

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Lint code
npm run lint
```

### Project Structure

```
app/                 # Pages and routes
├── page.tsx        # Home page
├── learn/          # Learning page
├── module/[id]/    # Dynamic module pages
├── timeline/       # Timeline page
├── assistant/      # AI assistant
└── layout.tsx      # Root layout

components/         # Reusable React components
├── ProgressBar
├── StepList
├── SystemTrace
├── DoubtBox
├── TabsSection
├── TimelineNode
└── ModuleCard

lib/               # Utility functions and data
├── modules.ts     # Learning modules data
├── timeline.ts    # Timeline data
├── gemini.ts      # Gemini API integration
└── validation.ts  # Input validation

types/            # TypeScript types
└── module.ts

tests/            # Unit tests
├── module.test.ts
├── timeline.test.ts
└── validation.test.ts
```

### Key File Explanations

| File | Purpose |
|------|---------|
| `lib/modules.ts` | Contains all learning module content. Edit here to change lessons. |
| `lib/timeline.ts` | Election timeline data. Edit to modify timeline stages. |
| `lib/gemini.ts` | Handles AI integration. Change system prompt here. |
| `lib/validation.ts` | Validates user input and prevents attacks. |
| `components/*` | UI components. Modify styling here. |
| `app/page.tsx` | Home page. Change hero text here. |

---

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Specific Test
```bash
npm test module.test.ts
```

### Test Coverage
```bash
npm test -- --coverage
```

### What's Tested

- ✅ Module loading and navigation
- ✅ Timeline ordering
- ✅ Input validation and sanitization
- ✅ Gemini API integration
- ✅ Component rendering

---

## 🚀 Deployment

### Option 1: Vercel (Recommended)

**Easiest option. Free tier available.**

1. Push code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository
5. Click "Environment Variables"
6. Add `GEMINI_API_KEY=your_server_side_key` in the Vercel dashboard (Environment Variables) and mark it as a server-side secret.
7. Click "Deploy"

Done! Your app is live at `your-project.vercel.app`

### Option 2: Docker

```bash
# Build image
docker build -t voteflow-learn .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_GEMINI_API_KEY=your_key \
  voteflow-learn

# Or use docker-compose
docker-compose up
```

### Option 3: Traditional Server (Ubuntu/Linux)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and install
git clone your-repo-url
cd VoteFlow
npm install
npm run build

# Run with PM2
npm install -g pm2
pm2 start npm --name "voteflow" -- start
pm2 save
```

---

## 🔍 Troubleshooting

### Issue: "Cannot find module '@google/generative-ai'"
**Solution**: Install dependencies
```bash
npm install
```

### Issue: "API key not configured"
**Solution**: 
1. Check `.env.local` has `NEXT_PUBLIC_GEMINI_API_KEY=your_key`
2. Restart dev server: `npm run dev`
3. Make sure key is not empty

### Issue: Gemini returns "Unauthorized"
**Solution**: 
- Key is invalid or expired
- Get a new key from https://aistudio.google.com
- Replace in `.env.local`

### Issue: Website shows blank page
**Solution**:
1. Open browser console: F12
2. Check for errors
3. Make sure dev server is running: `npm run dev`
4. Check port 3000 is not in use

### Issue: Components not loading
**Solution**:
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### Issue: Tests fail
**Solution**:
```bash
# Install dev dependencies
npm install --save-dev vitest @testing-library/react @vitejs/plugin-react

# Run tests
npm test
```

---

## 📚 Learning Resources

### Understanding the Code

1. **Module Structure**: Open `lib/modules.ts` to see how modules are structured
2. **Component Pattern**: Look at `components/ProgressBar.tsx` for example component
3. **Page Example**: Check `app/module/[id]/page.tsx` for dynamic routing
4. **API Integration**: See `lib/gemini.ts` for Gemini integration

### TypeScript

All code is in TypeScript. Key types are in `types/module.ts`:
- `Module` - Learning module structure
- `TimelineNode` - Timeline event
- `Doubt` - FAQ item
- `GeminiResponse` - AI response

---

## ✅ Pre-Launch Checklist

Before going live:

- [ ] Add your Gemini API key to `.env.local`
- [ ] Run `npm run dev` and test locally
- [ ] Try the AI assistant on `/assistant`
- [ ] Explore all modules at `/module/voting` etc.
- [ ] Check timeline at `/timeline`
- [ ] Run tests: `npm test`
- [ ] Build: `npm run build`
- [ ] Deploy to Vercel or your server

---

## 📞 Quick Command Reference

```bash
# Setup
npm install                    # Install dependencies
cp .env.example .env.local    # Create env file

# Development
npm run dev                    # Start dev server
npm run build                  # Build for production
npm start                      # Start production server

# Testing & Quality
npm test                       # Run tests
npm run lint                   # Check code style

# Deployment
npm run build && npm start    # Production build + start
docker build -t voteflow .   # Build Docker image
docker run -p 3000:3000 voteflow  # Run Docker container
```

---

## 🎓 Architecture Overview

```
User Browser
     ↓
Next.js App Router
     ↓
React Components (with Tailwind CSS)
     ↓
  ┌─────────────────────────────────┐
  │ Client-Side (No Auth Needed)    │
  ├─────────────────────────────────┤
  │ ✓ Static learning modules       │
  │ ✓ Timeline visualization        │
  │ ✓ Component interactions        │
  └─────────────────────────────────┘
     ↓
  ┌─────────────────────────────────┐
  │ Optional: Gemini API            │
  ├─────────────────────────────────┤
  │ • AI Q&A feature                │
  │ • Uses public API key           │
  │ • Rate limited to prevent abuse │
  └─────────────────────────────────┘
```

---

## 🎯 Next Steps

1. **Install and run**: `npm install && npm run dev`
2. **Get Gemini key**: Follow [Google Gemini Setup](#-google-gemini-api-key-required)
3. **Add to .env.local**: `NEXT_PUBLIC_GEMINI_API_KEY=your_key`
4. **Visit**: http://localhost:3000
5. **Explore**: Try all features
6. **Deploy**: Push to Vercel

---

**Questions?** Check the README.md or review the code comments in `lib/` and `components/` folders.

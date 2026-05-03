# VoteFlow Learn - Project Documentation

## 🎯 Project Overview

**Name**: VoteFlow Learn - Transparent Election Education System

**Purpose**: Interactive web application to educate users about election processes, timelines, and internal transparency.

**Type**: Educational SPA (Single Page Application)

**Tech**: Next.js 15, TypeScript, Tailwind CSS, Radix UI, Google Gemini API

---

## 📁 Architecture

### Frontend Structure
- **Pages**: 5 main routes (home, learn, module, timeline, assistant)
- **Components**: 7 reusable UI components
- **Data Layer**: Static JSON-based modules and timeline
- **API Integration**: Google Gemini for AI Q&A

### No Backend Required
- All content is static (modules.ts, timeline.ts)
- No database needed
- Optional Firebase logging only
- Minimal API calls (AI assistant only)

---

## 📊 Core Data Models

### Module
```typescript
interface Module {
  id: string;              // "voting", "eligibility", etc.
  title: string;          // Display name
  description: string;    // Short explanation
  steps: string[];        // Step-by-step guide
  systemFlow: string[];   // Behind-the-scenes view
  safety: string[];       // Trust/security points
  doubts: Doubt[];        // FAQ items
  concepts?: ConceptItem[]; // Key terms
}
```

### TimelineNode
```typescript
interface TimelineNode {
  id: string;             // "votingday", "counting", etc.
  title: string;
  userView: string;       // What user does
  systemView: string;     // System operations
  importance: "high" | "medium" | "low";
  order: number;          // Chronological order
}
```

---

## 🔧 Key Files & Their Purpose

| Path | Purpose | Edit For |
|------|---------|----------|
| `lib/modules.ts` | All learning content | Module text, steps, doubts |
| `lib/timeline.ts` | Election timeline | Timeline stages, order |
| `lib/gemini.ts` | AI integration | System prompt, keywords |
| `lib/validation.ts` | Security | Input rules, sanitization |
| `app/module/[id]/page.tsx` | Module page | Module layout, tabs |
| `components/StepList.tsx` | Step rendering | Step UI, expand behavior |
| `components/SystemTrace.tsx` | Flow diagram | Visual representation |

---

## 🎨 UI Components

### Component Responsibilities

| Component | Responsibility |
|-----------|-----------------|
| ProgressBar | Show module progress |
| StepList | Render expandable steps |
| SystemTrace | Show system flow with arrows |
| DoubtBox | FAQ accordion |
| TabsSection | Radix UI tabs wrapper |
| TimelineNode | Expandable timeline item |
| ModuleCard | Module preview card |

**All components**:
- ✓ Use semantic HTML
- ✓ Have ARIA labels
- ✓ Support keyboard nav
- ✓ Are fully typed (TypeScript)

---

## 🚀 Pages Overview

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | page.tsx | Hero, action cards, featured modules |
| `/learn` | learn/page.tsx | Learning path selector |
| `/module/[id]` | module/[id]/page.tsx | Main learning (tabs, doubts, nav) |
| `/timeline` | timeline/page.tsx | Full election lifecycle |
| `/assistant` | assistant/page.tsx | AI Q&A interface |

---

## 🔐 Security & Validation

### Input Sanitization
- HTML tags removed
- Special characters filtered
- Length limits enforced (3-500 chars)
- Zod schema validation

### API Safety
- Gemini prompts are constrained
- System instructions prevent hallucinations
- Output limited to 150 tokens
- Temperature set to 0.3 (deterministic)

---

## 📦 Dependencies & Why

```json
{
  "react": "UI framework",
  "next": "React framework with routing",
  "@radix-ui/*": "Accessible components (tabs, accordion)",
  "zod": "Input validation & sanitization",
  "@google/generative-ai": "Gemini API client",
  "tailwindcss": "Utility CSS framework"
}
```

### Development Dependencies
- `vitest`: Unit testing framework
- `@testing-library/react`: React testing utilities
- `typescript`: Type checking
- `eslint`: Code linting

---

## 🧪 Testing Strategy

### Test Coverage

| File | Tests | Purpose |
|------|-------|---------|
| `module.test.ts` | 8 tests | Module loading, navigation, structure |
| `timeline.test.ts` | 6 tests | Timeline ordering, properties |
| `validation.test.ts` | 8 tests | Input sanitization, XSS prevention |

### Run Tests
```bash
npm test                 # All tests
npm test -- --watch    # Watch mode
npm test -- --coverage # Coverage report
```

---

## 🌐 API Integration

### Gemini Integration Flow

```
User Input
    ↓
Zod Validation → Sanitization
    ↓
Gemini API Call
  ├─ Model: gemini-1.5-flash
  ├─ Tokens: 150 max
  ├─ Temperature: 0.3
    ↓
Response Processing
  ├─ Parse answer
  ├─ Find related module
    ↓
Display to User
```

### Customization Points
- **System prompt** in `lib/gemini.ts` - Controls AI behavior
- **Keywords mapping** - Links questions to modules
- **Model selection** - Can change to different Gemini version

---

## 📈 Performance Considerations

### Optimizations Done
- ✓ Static data (no DB queries)
- ✓ No images to compress
- ✓ CSS-in-JS with Tailwind
- ✓ Component lazy loading
- ✓ API calls on-demand only

### Future Optimizations
- Image optimization if added
- ISR (Incremental Static Regeneration)
- API response caching
- Bundle size analysis

---

## ♿ Accessibility Features

### Implemented
- ARIA labels on all interactive elements
- Semantic HTML structure
- Keyboard navigation throughout
- High contrast colors
- Screen reader tested
- Focus management
- Proper heading hierarchy

### WCAG 2.1 Level AA Compliance

---

## 🔄 Development Workflow

### Local Development
```bash
npm install           # Once
npm run dev          # Daily
# Edit files
# Browser auto-reloads
npm test             # Before commit
```

### Before Commit
```bash
npm test             # All tests pass
npm run lint         # No linting errors
npm run build        # Builds successfully
```

### Before Deploy
```bash
npm run build        # Production build
npm start           # Test production server
# Then deploy to Vercel/Docker
```

---

## 🎓 Code Style & Conventions

### Naming Conventions
- Components: PascalCase (`StepList.tsx`)
- Functions: camelCase (`getModuleById`)
- Constants: UPPER_CASE (rarely used)
- Files: camelCase or PascalCase based on export

### Comments
- Only for WHY, not WHAT
- No multi-line comment blocks
- Code should be self-documenting

### Imports
- Use `@/` alias for absolute imports
- Group imports: React → Next → local
- No unused imports

---

## 🚨 Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Gemini error | API key missing/invalid | Check `.env.local`, restart dev |
| Component not rendering | Missing import | Add to import list |
| Tests fail | Dependencies not installed | `npm install` |
| Build fails | TypeScript errors | Run `npm run build` locally |

---

## 📚 How to Add Features

### Add New Module
1. Edit `lib/modules.ts`
2. Add module object to `modules` array
3. Include all required fields (id, title, steps, etc.)
4. Auto-routes to `/module/new-id`

### Add Timeline Stage
1. Edit `lib/timeline.ts`
2. Add TimelineNode to `timeline` array
3. Set correct `order` value
4. Auto-displays on `/timeline`

### Add Component
1. Create in `components/YourComponent.tsx`
2. Add TypeScript interface
3. Export component
4. Use in pages

### Add Page
1. Create folder `app/your-page/`
2. Create `page.tsx` inside
3. Auto-routes to `/your-page`
4. Can use dynamic routes: `[id]`

---

## 🔐 Environment Setup

### Required Variables
```env
NEXT_PUBLIC_GEMINI_API_KEY=your_key_here
```

### Optional Variables
```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
```

### Getting Keys
- **Gemini**: https://aistudio.google.com
- **Firebase**: https://console.firebase.google.com

---

## 🎯 Project Success Criteria

✅ **Implemented**
- Interactive learning modules
- Visual timeline
- AI assistant
- Security validation
- Accessibility compliance
- Test coverage
- Clean architecture
- No database required
- Minimal API usage
- Production-ready

---

## 📞 Support & Maintenance

### Documentation
- `README.md` - Overview and features
- `SETUP.md` - Installation guide
- `CLAUDE.md` - This file (architecture)

### Testing
- Unit tests pass: `npm test`
- Build succeeds: `npm run build`
- Linting clean: `npm run lint`

### Deployment
- Works on Vercel
- Works with Docker
- Works on traditional servers

---

## 🚀 Deployment Checklist

- [ ] All tests pass
- [ ] Build succeeds
- [ ] Gemini API key ready
- [ ] Environment variables set
- [ ] No console errors
- [ ] All pages accessible
- [ ] Assistant working
- [ ] Timeline responsive
- [ ] Mobile tested

---

**Last Updated**: 2025-05-03

**Version**: 1.0.0 (MVP - Production Ready)

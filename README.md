# 🎯 Smart Coach - AI-Powered Interview Practice App

A comprehensive React-based interview practice application with AI-powered feedback, personalized questions, company-specific practice, and video recording capabilities.

## ✨ Features

### Phase 1: Core Interview Practice
- 🎤 **Mock Interviews**: Practice with behavioral interview questions
- 🤖 **AI Feedback**: Get scored (1-10) with improvement tips using Claude API
- 📊 **Dashboard**: Track your interview sessions with scores and history

### Phase 2: Enhanced Features
- ⭐ **STAR Method Helper**: Collapsible guidance panel with STAR compliance checking
- 📈 **Progress Analytics**: Recharts visualizations showing score trends and category performance
- 🏷️ **Question Categories**: 4 categories (Teamwork, Leadership, Problem-Solving, Conflict)
- 🎯 **Category Selection**: Choose specific categories to practice

### Phase 3: Advanced Features
- 📄 **Resume Upload**: Upload PDF resume with AI-powered skill/experience extraction
- ✨ **Personalized Questions**: Get 5 custom questions based on your resume
- 🏢 **Company-Specific Practice**: 5 company types with tailored questions
  - Google, Amazon, Microsoft, Startup, Consulting
  - 50 total company-specific questions
- 🎥 **Video Recording**: Record your answers with webcam (optional)
- 💡 **Company Tips**: Interview tips and values for each company

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` with your API keys (all optional):

```env
# Optional: For AI-powered feedback and resume analysis
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Optional: For video recording feature
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Note:** The app works without any API keys! It will use mock responses and disable video recording.

### 3. Run the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📖 Usage Guide

### Basic Interview Flow
1. **Start Interview**: Click "Start New Interview" from Dashboard
2. **Select Category**: Choose a question category or practice all
3. **Select Company** (optional): Pick a company for tailored questions
4. **Review Tips**: See company-specific interview tips
5. **Answer Questions**: Type or record video answers
6. **Get Feedback**: Receive AI scoring and STAR compliance analysis
7. **Track Progress**: View analytics and session history

### Resume-Based Practice
1. **Upload Resume**: Go to Profile page and upload PDF
2. **AI Analysis**: System extracts skills and experiences
3. **Get Personalized Questions**: 5 questions generated from your background
4. **Toggle Mode**: Switch between General and Resume-Based questions

### Video Recording (Optional)
1. **Configure Supabase**: Add credentials to `.env`
2. **Create Storage Bucket**: Named `interview-videos` in Supabase
3. **Grant Permissions**: Allow webcam access when prompted
4. **Record Answers**: Use video controls during interview

## 🎨 Features Breakdown

| Feature | Description | Status |
|---------|-------------|--------|
| 15 General Questions | Standard behavioral questions | ✅ |
| 50 Company Questions | 10 per company type | ✅ |
| Unlimited Resume Questions | AI-generated from resume | ✅ |
| STAR Method Helper | Guidance + compliance checking | ✅ |
| 4 Question Categories | Teamwork, Leadership, etc. | ✅ |
| 5 Company Types | Google, Amazon, Microsoft, etc. | ✅ |
| Progress Analytics | Charts and insights | ✅ |
| Video Recording | Webcam capture with playback | ✅ |
| AI Feedback | Claude-powered scoring | ✅ |
| Resume Upload | PDF parsing with AI | ✅ |

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Charts**: Recharts
- **AI**: Claude API (Anthropic)
- **Storage**: Supabase (optional, for videos)
- **Deployment**: Vercel

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CategorySelector.tsx
│   ├── CompanySelector.tsx
│   ├── CompanyTips.tsx
│   ├── StarHelper.tsx
│   └── VideoRecorder.tsx
├── pages/              # Main application pages
│   ├── Dashboard.tsx
│   ├── InterviewPage.tsx
│   ├── AnalyticsPage.tsx
│   └── ProfilePage.tsx
├── data/               # Question datasets
│   ├── questions.ts
│   └── companyQuestions.ts
├── lib/                # Utility functions
│   ├── claude.ts
│   ├── resumeParser.ts
│   ├── videoStorage.ts
│   └── supabase.ts
└── types/              # TypeScript interfaces
    └── index.ts
```

## 🚢 Deployment

### Deploy to Vercel

1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git push -u origin main
   ```

2. Import to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables (if using AI features)
   - Deploy!

3. Add Environment Variables in Vercel:
   - `VITE_ANTHROPIC_API_KEY` (optional)
   - `VITE_SUPABASE_URL` (optional)
   - `VITE_SUPABASE_ANON_KEY` (optional)

## 🔑 API Keys (Optional)

### Anthropic Claude API
- Sign up at [console.anthropic.com](https://console.anthropic.com)
- Create API key
- Used for: AI feedback, resume analysis, personalized questions
- **Fallback**: Mock responses and keyword-based parsing

### Supabase
- Sign up at [supabase.com](https://supabase.com)
- Create project and get URL + anon key
- Create storage bucket: `interview-videos`
- Used for: Video recording storage
- **Fallback**: Video recording disabled

## 🎯 Interview Question Sources

- **General Questions**: 15 behavioral questions across all categories
- **Google**: Innovation, scale, data-driven decisions (10 questions)
- **Amazon**: Leadership principles, customer obsession (10 questions)
- **Microsoft**: Growth mindset, collaboration (10 questions)
- **Startup**: Agility, resourcefulness, ambiguity (10 questions)
- **Consulting**: Problem-solving, client management (10 questions)
- **Resume-Based**: AI-generated from your uploaded resume (5 questions)

## 🔒 Privacy & Security

- ✅ All data stored locally in browser (localStorage)
- ✅ `.env` file excluded from Git
- ✅ No authentication required
- ✅ Resume data stays in your browser
- ⚠️ Claude API calls made from browser (consider backend proxy for production)

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Feel free to open issues or submit pull requests.

## 🙏 Acknowledgments

- Built with React and TypeScript
- AI powered by Anthropic Claude
- Charts by Recharts
- Styled with Tailwind CSS

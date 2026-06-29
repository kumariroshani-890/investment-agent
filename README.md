📌 Project Title

AI Investment Research Agent

📖 Overview

This project is an AI-powered investment research assistant that analyzes public companies and provides:

Stock summary
Financial insights
Risk analysis
Investment recommendation (BUY / HOLD / SELL)

It uses Next.js frontend + API routes + AI-based analysis engine.

⚙️ How to Run
1. Install dependencies
npm install
2. Setup environment variables

Create .env.local:

GEMINI_API_KEY=your_key_here
3. Run project
npm run dev

Open:

http://localhost:3000
🏗️ Architecture
Frontend: Next.js (App Router)
Backend: Next.js API Routes
AI Engine: Google Gemini API
Data Flow:
UI → /api/research → AI model → structured response → UI
🔑 Key Decisions & Trade-offs
✔ Used AI instead of real stock API

Because:

Faster development
Better reasoning output
Easier to explain insights
✔ Mock stock endpoint (optional upgrade)

Real APIs like Yahoo Finance require rate limits & keys.

❌ What was not included
Live trading
Portfolio management
Authentication
📊 Example Outputs
Tesla
Recommendation: HOLD
Risk: High competition
Growth: EV expansion
Apple
Recommendation: BUY
Reason: Strong ecosystem, stable revenue
🚀 Improvements (Future Scope)
Real-time stock API integration
Portfolio tracker
Login system
Sentiment analysis from news
Faster AI streaming responses
## 🌐 Live Demo
https://investment-agent-eta.vercel.app/

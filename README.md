# ContentFlow AI

An intelligent content strategy and social media planning web application built with React, Tailwind CSS, Firebase (Auth & Firestore), and the Google Gemini API.

## Features

- **Authentication**: Google Sign-In and Guest (anonymous) mode via Firebase Auth.
- **AI Idea Generator**: Generate content headlines, copy, and visual/video concepts using Gemini.
- **Content Calendar**: Schedule posts and auto-generate 7-day content plans.
- **Trending Topics**: Fetch current digital marketing trends via Gemini with Google Search grounding.
- **Analytics Dashboard**: Visualize content performance and distribution with Recharts.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and fill in your Firebase and Gemini API credentials:
   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**:
   ```bash
   npm start
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## Available Scripts

- `npm start` — Runs the app in development mode at `http://localhost:3000`.
- `npm test` — Launches the Jest test runner.
- `npm run build` — Builds the production bundle into `build/`.

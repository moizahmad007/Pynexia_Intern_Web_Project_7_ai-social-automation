# AI Social Automation

A full-stack starter application for AI-assisted social content creation and scheduling.

## Requirements
- Node.js 20+
- MongoDB Community or MongoDB Atlas
- An AI provider API key (optional; demo mode works without one)

## 1. Configure the server
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Edit `server/.env` and set `MONGO_URI`, `JWT_SECRET`, and (optionally) `AI_API_KEY`, `AI_API_URL`, `AI_MODEL`.

## 2. Configure the client
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL (normally http://localhost:5173).

## Demo account
Register a new account from the app. There is no hard-coded shared account.

## Important notes
- AI keys must stay in `server/.env`; never put secrets in React/Vite environment variables.
- Without an AI key, the generator returns a clearly labeled demo response.
- The scheduler marks due posts as `published` in demo mode. Real publishing requires OAuth, approved app permissions, and platform-specific publishing adapters.
- The starter includes JWT authentication and basic validation. Before production, add email verification, password reset, rate limiting, CSRF strategy appropriate to deployment, audit logs, stronger validation, backups, and tests.

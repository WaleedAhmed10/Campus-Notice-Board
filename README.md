# Campus Notice Board — Lab 10A

A full-stack notice board app built with React, Supabase, and deployed on Vercel.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Supabase credentials
Copy `.env.local.example` to `.env.local` and fill in your values:
```bash
cp .env.local.example .env.local
```
Then edit `.env.local` with your real Supabase Project URL and anon key  
(from Supabase Dashboard → Settings → API).

### 3. Run locally
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

## Project Structure

```
src/
├── lib/
│   └── supabaseClient.js     # Supabase client (single instance)
├── components/
│   ├── Auth.jsx              # Sign up / Sign in form
│   ├── Navbar.jsx            # Top nav with sign-out
│   ├── NoticeBoard.jsx       # Main board with filters & realtime
│   ├── NoticeCard.jsx        # Single notice display
│   └── NoticeForm.jsx        # Post a new notice (signed-in only)
├── styles/
│   └── index.css             # Global styles
├── App.jsx                   # Root component, session management
└── main.jsx                  # React entry point
```

## Supabase Setup (Required before running)

1. Create project at supabase.com
2. Create `profiles` and `notices` tables (see Lab 10A manual Section 3.2)
3. Enable RLS and add all 5 policies (Section 3.3)
4. Add the auto-create profile trigger (Section 3.4)
5. Run: `ALTER PUBLICATION supabase_realtime ADD TABLE notices;`

## Deployment (Vercel)

1. Push this repo to GitHub (public)
2. Import on vercel.com
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as Environment Variables
4. Deploy

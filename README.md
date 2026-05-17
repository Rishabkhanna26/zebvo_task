# Zebvo — AI Social Media Content Studio

An AI-powered social media content creation platform built with Next.js 14 (App Router), Supabase, and Google Gemini.

---

## ⚡ Quick Start (Step by Step)

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Go to [https://supabase.com](https://supabase.com) and create a new project
2. Once created, open **SQL Editor** and paste the entire contents of `supabase-schema.sql`
3. Click **Run** — this creates all tables, policies, and triggers

### 3. Get your credentials

From your Supabase project dashboard → **Settings → API**:
- Copy **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- Copy **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Copy **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`

From [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey):
- Create an API key → `GEMINI_API_KEY`

### 4. Fill in your .env.local

Open `.env.local` and fill in all values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
GEMINI_API_KEY=AIzaSy...
NEXTAUTH_SECRET=any-random-string-here
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Zebvo
```

### 5. Enable Email Auth in Supabase

In your Supabase dashboard:
- Go to **Authentication → Providers**
- Make sure **Email** is enabled
- Optionally turn off "Confirm email" for dev (Authentication → Settings → uncheck "Enable email confirmations")

### 6. Run the project

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
zebvo/
├── app/
│   ├── (auth)/
│   │   ├── login/page.jsx
│   │   └── signup/page.jsx
│   ├── dashboard/
│   │   ├── layout.jsx                    ← auth guard + sidebar/navbar
│   │   ├── page.jsx                      ← redirects to /overview
│   │   ├── overview/
│   │   │   ├── page.jsx                  ← merges all overview components
│   │   │   └── _components/
│   │   │       ├── StatsCard.jsx
│   │   │       ├── RecentContent.jsx
│   │   │       └── WorkspaceQuickView.jsx
│   │   ├── workspaces/
│   │   │   ├── page.jsx
│   │   │   └── _components/
│   │   │       ├── WorkspaceCard.jsx
│   │   │       └── CreateWorkspaceModal.jsx
│   │   ├── generate/
│   │   │   ├── page.jsx
│   │   │   └── _components/
│   │   │       ├── PlatformSelector.jsx
│   │   │       ├── ToneSelector.jsx
│   │   │       └── GeneratedOutput.jsx
│   │   ├── content/
│   │   │   ├── page.jsx
│   │   │   └── _components/
│   │   │       ├── ContentCard.jsx
│   │   │       └── ContentFilters.jsx
│   │   ├── schedule/
│   │   │   ├── page.jsx
│   │   │   └── _components/
│   │   │       ├── ScheduleForm.jsx
│   │   │       ├── ScheduledList.jsx
│   │   │       └── CalendarView.jsx
│   │   └── export/
│   │       ├── page.jsx
│   │       └── _components/
│   │           ├── ExportOptions.jsx
│   │           └── ExportPreview.jsx
│   ├── api/
│   │   ├── generate/route.js             ← Gemini text generation
│   │   ├── generate/image/route.js       ← Gemini image generation
│   │   ├── workspaces/route.js
│   │   ├── content/route.js
│   │   ├── schedules/route.js
│   │   └── export/route.js
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── components/
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   └── index.jsx    (Badge, Card, EmptyState, LoadingSpinner, LoadingPage)
│   └── layout/
│       ├── Sidebar.jsx
│       └── Navbar.jsx
├── hooks/
│   ├── useAuth.js
│   ├── useWorkspace.js
│   └── useContent.js
├── lib/
│   ├── supabase.js       ← client + queries
│   ├── gemini.js         ← AI generation
│   └── utils.js          ← export helpers, date, cn()
├── supabase-schema.sql   ← run this in Supabase SQL editor
├── .env.local            ← fill in your credentials
├── jsconfig.json
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## 🎯 Features

| Feature | Status |
|---|---|
| Sign up / Login | ✅ |
| Protected Dashboard | ✅ |
| Create / Edit / Delete Workspaces | ✅ |
| AI Content Generation (Gemini) | ✅ |
| 8 Platform types (Instagram, LinkedIn, Twitter, etc.) | ✅ |
| 7 Tone options | ✅ |
| AI Image Generation | ✅ |
| Save / Edit / Delete Content | ✅ |
| Content Status Workflow (draft → approved → published) | ✅ |
| Scheduling UI (List + Calendar view) | ✅ |
| Export to PDF | ✅ |
| Export to Markdown | ✅ |
| Export to ZIP/JSON | ✅ |
| Reel/Video Script generation | ✅ |
| Copy to clipboard | ✅ |
| Responsive design | ✅ |
| Collapsible sidebar | ✅ |

---

## 🛠 Tech Stack

- **Next.js 14** — App Router, Server Components, API Routes
- **Supabase** — Auth, PostgreSQL database, Row Level Security
- **Google Gemini** — `gemini-1.5-flash` for text, `gemini-2.0-flash-preview-image-generation` for images
- **Tailwind CSS** — utility-first styling
- **jsPDF** — PDF export
- **JSZip** — ZIP export
- **lucide-react** — icons
- **react-hot-toast** — notifications

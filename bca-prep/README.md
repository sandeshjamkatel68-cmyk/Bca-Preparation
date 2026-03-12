# BCAprep — TU 6th Semester Exam 2082

A study app for BCA 6th Semester students at Madan Bhandari Memorial College.

## Features
- 500+ questions across 5 subjects
- Weight-based priority system (Key / Hard / Medium / Easy)
- Per-question countdown timers with buzzer alert
- MCQ test engine with question palette, Previous/Skip/Submit
- Smart time allocation based on days left until each exam
- Progress tracking saved to localStorage

## Exam Schedule (pre-loaded)
| Subject | Date |
|---|---|
| Mobile Programming (CACS351) | 25 April 2026 |
| Distributed System (CACS352) | 27 April 2026 |
| Applied Economics (CAEC353) | 30 April 2026 |
| Advanced Java (CACS354) | 2 May 2026 |
| Network Programming (CACS355) | 4 May 2026 |

---

## Deploy to Vercel (3 steps)

### Option A — GitHub + Vercel (recommended)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects Vite — just click **Deploy**. Done!

### Option B — Vercel CLI
```bash
npm install -g vercel
cd bca-prep
npm install
vercel
```

---

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

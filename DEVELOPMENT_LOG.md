# Development Log

## 2026-07-19

- Created React + Vite project
- Setup GitHub repository
- Verified local development server
---

## 2026-07-30

### Sprint 1.1
- Created project folder structure
- Added pages directory
- Added components directory
- Added data directory
- Added styles directory
- Added utils directory

### Sprint 1.2
- Replaced default Vite page
- Created Learning Hub Home page
- Added basic responsive layout

---

## 2026-11-14

### Git Recovery
- Found that commit `4949d9c` ("Okay") was pushed to `main` by mistake instead of `learn-with-game`
- Merged `main` into `learn-with-game` (mascot image conflicts resolved with `--ours`)
- Rolled `main` back to `1d84d46` ("Update english exam") and force-pushed

### Merge Damage Fixes
- `Home.jsx` — removed broken leftover button JSX, fixed unclosed Fast Tutor button
- `QuickTest.jsx` — rewrote file (two versions mixed together by the merge)
- `MascotFeedback.jsx` — fixed broken JSX, restored mascot feedback
- `App.jsx` — added missing `/fast-tutor/:subjectId` route (blank page)

### Fast Tutor
- Added 3 more questions per subject (6 per subject, 30 total)
- Random 3 questions per round, shuffled question order and choices
- Restored mascot feedback: success / fail / great-job (3-streak) / winner / celebrate
- Added "ตรวจคำตอบ" → feedback → "ข้อต่อไป" flow

### M1 Entrance Exam Prep
- New `src/data/prepM1Questions.js` — 5 subjects × 20 questions (practice set, not real exam)
- New route `/prep-m1/:subjectId`, section added to Fast Tutor page
- 30-minute countdown timer (orange < 5 min, red < 1 min, auto-submit on time up)

### Score History
- New `src/utils/scoreHistory.js` — save/read/clear history in localStorage (max 500)
- New `src/pages/History.jsx` at `/history` — filter by name, average score, delete
- Results saved automatically after each test (name, mode, subject, score, time)
- Added "📊 ประวัติคะแนน" button on Home

### P5 Learn Pages
- New `src/data/p5LessonDetails.js` — 20 lessons (5 subjects × 4), each with intro, sections, examples, summary
- New `src/pages/Learn.jsx` at `/grade/:gradeId/subject/:subjectId/learn/:lessonIndex`
- LEARN card and lesson rows in Subject Hub now open lesson pages
- Uses `ready.png` / `thinking.png` mascots

### Next
- Review lesson content and M1 questions with a teacher
- End-of-lesson practice questions
- Track read lessons
- Clean up unused old pages

# 📚 Learning Hub

A learning application for iPad built with React + Vite.

## Current Status

- [x] GitHub Repository
- [x] React + Vite
- [x] Local Development Server
- [x] React Router (Home → Grade → Subject → Learn / Quiz / Game)
- [x] Tailwind CSS
- [ ] Material UI
- [ ] PWA
- [ ] GitHub Pages

## Branches

- `main` — stable version (rolled back to `1d84d46` on 2026-11-14)
- `learn-with-game` — active development branch (Grade / Subject Hub / Quiz / Game / Fast Tutor)

---

## Grade Structure

- [x] Grade levels: K1–K3, P1–P6, M1–M6 (`learningHubStructure.js`)
- [x] 8 subjects per grade (Thai, Math, Science, Social, English, Art, Health, Career)
- [x] P5 content: 5 subjects with lessons + quiz (`p5Content.js`)
- [ ] Content for other grades

---

## P5 Learn (Lesson Pages)

- [x] Thai — ชนิดของคำ, ประโยค, การอ่านจับใจความ, การเขียนสื่อสาร
- [x] Math — เศษส่วน, ทศนิยม, ร้อยละ, รูปเรขาคณิต
- [x] Science — สิ่งมีชีวิต, แรงและการเคลื่อนที่, วัฏจักรน้ำ, ระบบสุริยะ
- [x] Social — หน้าที่พลเมือง, เศรษฐศาสตร์, ประวัติศาสตร์ไทย, ภูมิศาสตร์
- [x] English — Present Simple, Pronouns, Vocabulary, Questions & Answers
- [ ] Review content with a teacher
- [ ] End-of-lesson practice questions
- [ ] Track lessons already read (✓)

---

## Fast Tutor

- [x] 5 subjects, 6 questions each (random 3 per round)
- [x] Shuffled question order and answer choices
- [x] Mascot feedback (correct / wrong / streak / finished)

## M1 Entrance Exam Prep

- [x] 5 subjects × 20 questions (`prepM1Questions.js`)
- [x] 30-minute countdown timer per subject
- [ ] Review questions and answers with a teacher
- [ ] Combined 5-subject mock exam
- [ ] Selectable exam duration

---

## Features

- [x] Student name (session)
- [x] Score history with name, subject, score, time (`/history`, localStorage)
- [x] Mascot feedback images
- [ ] Remember student name permanently
- [ ] Online score history (Firebase / Supabase)
- [ ] Progress chart
- [ ] XP
- [ ] Badges
- [ ] Offline Mode
- [ ] Parent Dashboard

---

## Cleanup

- [ ] Remove or reconnect unused old pages (English, Math, Science, Social, Thai, Lesson, Tense, Vocabulary, …)
- [ ] Remove empty components (Button, Card, Header)

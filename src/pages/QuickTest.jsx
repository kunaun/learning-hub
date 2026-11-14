import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import quicktest from "../data/QuickTest";
import fastTutorQuestions from "../data/fastTutorQuestions";
import prepM1Questions from "../data/prepM1Questions";
import { addHistory } from "../utils/scoreHistory";
import { getStudentName } from "./Home";
import MascotFeedback from "../components/MascotFeedback";

const subjectNames = {
  thai: "ภาษาไทย",
  science: "วิทยาศาสตร์",
  math: "คณิตศาสตร์",
  english: "ภาษาอังกฤษ",
  social: "สังคมศึกษา",
};

const QUESTIONS_PER_TEST = 3;
const PREP_TIME_SEC = 30 * 60; // เวลาสอบเตรียม ม.1 ต่อวิชา (30 นาที)

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildTest(raw, limit) {
  const picked = shuffle(raw).slice(0, limit);
  return picked.map((q) => ({ ...q, options: shuffle(q.options || q.choices || []) }));
}

export default function QuickTest({ mode = "fast" }) {
  const { subjectId } = useParams();
  const navigate = useNavigate();

  // mode="fast"   /fast-tutor/:subjectId  → สุ่ม 3 ข้อจาก fastTutorQuestions
  // mode="prepM1" /prep-m1/:subjectId     → ทุกข้อจาก prepM1Questions (สลับลำดับ)
  // /quick-test (ไม่มี subjectId)           → ทุกข้อจาก QuickTest.js
  const isPrep = mode === "prepM1";
  const bank = isPrep ? prepM1Questions : fastTutorQuestions;
  const raw = subjectId ? bank[subjectId] || [] : quicktest;
  const limit = subjectId && !isPrep ? QUESTIONS_PER_TEST : raw.length;
  const subjectTitle = subjectNames[subjectId] || subjectId;
  const title = subjectId ? (isPrep ? `เตรียมสอบ ม.1 • ${subjectTitle}` : subjectTitle) : "Quick Test";
  const backPath = subjectId ? "/fast-tutor" : "/";

  const [questions, setQuestions] = useState(() => buildTest(raw, limit));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(PREP_TIME_SEC);
  const [timeUp, setTimeUp] = useState(false);

  // เปลี่ยนวิชาหรือโหมด → สุ่มชุดใหม่
  useEffect(() => {
    setQuestions(buildTest(raw, limit));
    setCurrentIndex(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
    setAnswers([]);
    setTimeLeft(PREP_TIME_SEC);
    setTimeUp(false);
  }, [subjectId, mode]); // eslint-disable-line react-hooks/exhaustive-deps

  // จับเวลาถอยหลัง (เฉพาะโหมดเตรียมสอบ ม.1)
  useEffect(() => {
    if (!isPrep || showResult) return;
    if (timeLeft <= 0) {
      setTimeUp(true);
      setShowResult(true);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [isPrep, showResult, timeLeft]);

  // บันทึกประวัติเมื่อทำเสร็จหรือหมดเวลา (บันทึกครั้งเดียวต่อรอบ)
  const [saved, setSaved] = useState(false);
  const [feedback, setFeedback] = useState(null); // null | { correct }
  const [streak, setStreak] = useState(0);
  useEffect(() => {
    if (!showResult || saved || questions.length === 0) return;
    addHistory({
      name: getStudentName() || "ผู้เรียน",
      mode: subjectId ? mode : "quick",
      subject: subjectId ? subjectNames[subjectId] || subjectId : "Quick Test",
      score,
      total: questions.length,
      timeUsed: isPrep ? PREP_TIME_SEC - timeLeft : null,
      timeUp,
    });
    setSaved(true);
  }, [showResult]); // eslint-disable-line react-hooks/exhaustive-deps

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-slate-100 p-8 text-center">
        <h1 className="text-2xl font-bold">ยังไม่มีคลังคำถามสำหรับวิชานี้</h1>
        <button
          onClick={() => navigate("/fast-tutor")}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-white"
        >
          กลับไปเลือกวิชา
        </button>
      </div>
    );
  }

  const question = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  function submitAnswer() {
    if (!selectedAnswer || feedback) return;
    const correct = selectedAnswer === question.answer;
    if (correct) setScore((s) => s + 1);
    setStreak((s) => (correct ? s + 1 : 0));
    setAnswers((previous) => [
      ...previous,
      { selected: selectedAnswer, correct: question.answer, isCorrect: correct },
    ]);
    setFeedback({ correct });
  }

  // ไปข้อถัดไปหลังดูผลเฉลย
  function goNext() {
    setFeedback(null);
    if (isLast) {
      setShowResult(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer("");
    }
  }

  function restartTest() {
    setQuestions(buildTest(raw, limit));
    setSaved(false);
    setFeedback(null);
    setStreak(0);
    setTimeLeft(PREP_TIME_SEC);
    setTimeUp(false);
    setCurrentIndex(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
    setAnswers([]);
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-slate-100 px-6 py-10">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow-lg">
          <MascotFeedback
            finished
            correct
            score={score}
            total={questions.length}
          />
          <h1 className="mt-4 text-3xl font-bold">ทำแบบทดสอบเสร็จแล้ว!</h1>
          <p className="mt-3 text-xl text-slate-600">{title}</p>
          {isPrep && (
            <p className={`mt-2 font-semibold ${timeUp ? "text-red-600" : "text-slate-500"}`}>
              {timeUp ? "⏰ หมดเวลา! ข้อที่ยังไม่ได้ตอบนับเป็นผิด" : `⏱️ ใช้เวลา ${formatTime(PREP_TIME_SEC - timeLeft)}`}
            </p>
          )}

          <div className="my-6">
            <p className="text-slate-600">คะแนนของคุณ</p>
            <p className="text-5xl font-bold text-blue-600">
              {score} / {questions.length}
            </p>
          </div>

          <div className="mb-8 space-y-3 text-left">
            {questions.map((item, i) => (
              <div key={i} className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold">
                  {i + 1}. {item.question}
                </p>
                <p className={answers[i]?.isCorrect ? "text-green-600" : "text-red-600"}>
                  {answers[i]?.isCorrect ? "✓ ถูกต้อง" : "✗ คำตอบที่ถูก: " + item.answer}
                </p>
                {item.explanation && (
                  <p className="mt-1 text-sm text-slate-600">{item.explanation}</p>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={restartTest}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              ทำใหม่อีกครั้ง
            </button>
            <button
              onClick={() => navigate("/fast-tutor")}
              className="rounded-xl bg-slate-200 px-6 py-3 font-semibold hover:bg-slate-300"
            >
              เลือกวิชาอื่น
            </button>
            <Link to="/" className="rounded-xl px-6 py-3 font-semibold text-slate-600">
              ⬅️ Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <button onClick={() => navigate(backPath)} className="text-slate-500">
            ← กลับ
          </button>
          <h1 className="text-2xl font-bold">{title}</h1>
          <div className="flex items-center gap-2">
            {isPrep && (
              <span className={`rounded-full px-4 py-2 font-mono font-semibold ${
                timeLeft <= 60 ? "animate-pulse bg-red-100 text-red-700" : timeLeft <= 300 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-700"
              }`}>
                ⏱️ {formatTime(timeLeft)}
              </span>
            )}
            <span className="rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">
              ข้อ {currentIndex + 1} / {questions.length}
            </span>
          </div>
        </div>

        <div className="mb-6 h-3 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <h2 className="mb-8 text-xl font-semibold">{question.question}</h2>

        <div className="space-y-3">
          {question.options.map((option, i) => (
            <button
              key={i}
              onClick={() => !feedback && setSelectedAnswer(option)}
              disabled={!!feedback}
              className={`w-full rounded-xl border-2 p-4 text-left transition ${
                feedback && option === question.answer
                  ? "border-green-500 bg-green-50 text-green-700"
                  : feedback && selectedAnswer === option
                  ? "border-red-500 bg-red-50 text-red-700"
                  : selectedAnswer === option
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              <span className="mr-3 font-bold">{String.fromCharCode(65 + i)}.</span>
              {option}
            </button>
          ))}
        </div>

        {feedback && (
          <MascotFeedback
            correct={feedback.correct}
            explanation={question.explanation}
            streak={streak}
          />
        )}

        <button
          onClick={feedback ? goNext : submitAnswer}
          disabled={!selectedAnswer}
          className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {!feedback ? "ตรวจคำตอบ" : isLast ? "ดูคะแนน 🏁" : "ข้อต่อไป →"}
        </button>
      </div>
    </div>
  );
}

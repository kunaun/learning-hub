
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import fastTutorQuestions from "../data/fastTutorQuestions";

const subjectNames = {
  thai: "ภาษาไทย",
  science: "วิทยาศาสตร์",
  math: "คณิตศาสตร์",
  english: "ภาษาอังกฤษ",
  social: "สังคมศึกษา"
};

export default function QuickTest() {
  const { subjectId } = useParams();
  const navigate = useNavigate();

  const questions = fastTutorQuestions[subjectId] || [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState([]);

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
  const isCorrect = selectedAnswer === question.answer;

  function submitAnswer() {
    if (!selectedAnswer) return;

    const correct = selectedAnswer === question.answer;

    if (correct) {
      setScore((previous) => previous + 1);
    }

    setAnswers((previous) => [
      ...previous,
      {
        selected: selectedAnswer,
        correct: question.answer,
        isCorrect: correct
      }
    ]);

    if (currentIndex === questions.length - 1) {
      setShowResult(true);
    } else {
      setCurrentIndex((previous) => previous + 1);
      setSelectedAnswer("");
    }
  }

  function restartTest() {
    setCurrentIndex(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
    setAnswers([]);
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-slate-100 px-6 py-12">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center shadow-lg">
          <div className="text-6xl">🏆</div>
          <h1 className="mt-4 text-3xl font-bold">ทำแบบทดสอบเสร็จแล้ว!</h1>
          <p className="mt-3 text-xl text-slate-600">
            {subjectNames[subjectId]}
          </p>

          <div className="my-8 rounded-2xl bg-blue-50 p-6">
            <p className="text-slate-600">คะแนนของคุณ</p>
            <p className="mt-2 text-5xl font-bold text-blue-600">
              {score} / {questions.length}
            </p>
          </div>

          <div className="mb-8 space-y-3 text-left">
            {questions.map((item, index) => (
              <div key={index} className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold">
                  {index + 1}. {item.question}
                </p>
                <p className={answers[index]?.isCorrect ? "mt-2 text-green-600" : "mt-2 text-red-600"}>
                  {answers[index]?.isCorrect ? "✓ ถูกต้อง" : "✗ คำตอบที่ถูก: " + item.answer}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={restartTest}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              ทำอีกครั้ง
            </button>
            <button
              onClick={() => navigate("/fast-tutor")}
              className="rounded-xl bg-slate-200 px-6 py-3 font-semibold hover:bg-slate-300"
            >
              เลือกวิชาอื่น
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => navigate("/fast-tutor")}
          className="mb-8 rounded-lg bg-white px-5 py-2 shadow hover:bg-slate-50"
        >
          ← กลับไปเลือกวิชา
        </button>

        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold">
              {subjectNames[subjectId] || "Quick Test"}
            </h1>
            <span className="rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">
              ข้อ {currentIndex + 1} / {questions.length}
            </span>
          </div>

          <div className="mb-6 h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{
                width: `${((currentIndex + 1) / questions.length) * 100}%`
              }}
            />
          </div>

          <h2 className="mb-8 text-xl font-semibold">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => setSelectedAnswer(option)}
                className={`w-full rounded-xl border-2 p-4 text-left transition ${
                  selectedAnswer === option
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 hover:border-blue-300"
                }`}
              >
                <span className="mr-3 font-bold">
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
              </button>
            ))}
          </div>

          <button
            onClick={submitAnswer}
            disabled={!selectedAnswer}
            className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {currentIndex === questions.length - 1 ? "ส่งคำตอบและดูคะแนน" : "ข้อต่อไป"}
          </button>
        </div>
      </div>
    </div>
  );
}

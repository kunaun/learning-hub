import { useState } from 'react'; // 1. เพิ่ม useState
import { Link } from 'react-router-dom'; // 2. เพิ่ม Link
import { useNavigate, useParams } from "react-router-dom";
import quicktest from "../data/QuickTest";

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

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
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

  const quiz = quicktest[index];

  function choose(choice) {
  function submitAnswer() {
    if (selected) return;

    setSelected(choice);

    if (choice === quiz.answer) {
    if (correct) {
      setScore(score + 1);
    }

    setAnswers((previous) => [
      ...previous,
      {
        selected: selectedAnswer,
        correct: question.answer,
        isCorrect: correct
  }

  function next() {
    if (currentIndex === questions.length - 1) {
      setShowResult(true);
    } else {
      setCurrentIndex((previous) => previous + 1);
    setSelected(null);
    }
  }

  function restartTest() {
    setIndex(index + 1);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
    setAnswers([]);
  }

  if (showResult) {
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[600px]">
          <div className="text-6xl">🏆</div>
          <h1 className="mt-4 text-3xl font-bold">ทำแบบทดสอบเสร็จแล้ว!</h1>
          <p className="mt-3 text-xl text-slate-600">
            {subjectNames[subjectId]}
          </p>
        <Link to="/">⬅️ Back to Home</Link>

            <p className="text-slate-600">คะแนนของคุณ</p>
        <h1 className="text-3xl font-bold mb-2">Pronouns</h1>
              {score} / {questions.length}
            </p>
          </div>

          <div className="mb-8 space-y-3 text-left">
            {questions.map((item, index) => (
              <div key={index} className="rounded-xl bg-slate-50 p-4">
        <p className="mb-6">
          Question {index + 1} / {quicktest.length}
        </p>

                  {answers[index]?.isCorrect ? "✓ ถูกต้อง" : "✗ คำตอบที่ถูก: " + item.answer}
                </p>
        <h2 className="text-xl font-semibold mb-6">{quiz.question}</h2>
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>

        <div className="space-y-3">
          {quiz.choices.map((choice) => (
            <button
              key={choice}
              onClick={() => choose(choice)}
              className="w-full border rounded-lg p-3 text-left hover:bg-blue-50"
            >
              {choice}
            </button>
            <button
              onClick={() => navigate("/fast-tutor")}
              className="rounded-xl bg-slate-200 px-6 py-3 font-semibold hover:bg-slate-300"
          ))}
              เลือกวิชาอื่น
            </button>
        </div>

        {selected && (
          <div className="mt-8">
            {selected === quiz.answer ? (
              <div className="text-green-600 font-bold">✅ Correct</div>
            ) : (
              <div className="text-red-600 font-bold">❌ Wrong</div>
            )}

            <div className="mt-3">
              <strong>Answer:</strong> {quiz.answer}
            </div>

            <div className="mt-2">{quiz.explanation}</div>

            {index < quicktest.length - 1 && (
  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-3xl">
              <button
                onClick={next}
                className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
              >
                Next →
              </button>
            )}

            {index === quicktest.length - 1 && (
              <div className="mt-6 text-xl font-bold text-green-700">
                🎉 Finished
                <div className="mt-3">
                  Score: {score} / {quicktest.length} {/* 3. แก้ไขจาก pronouns.length เป็น quicktest.length */}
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
            )}
          </div>
        )}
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
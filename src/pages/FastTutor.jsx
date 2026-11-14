
import { useNavigate } from "react-router-dom";

const subjects = [
  { id: "thai", name: "ภาษาไทย", icon: "📜", color: "bg-orange-500" },
  { id: "science", name: "วิทยาศาสตร์", icon: "🧪", color: "bg-green-500" },
  { id: "math", name: "คณิตศาสตร์", icon: "➗", color: "bg-blue-500" },
  { id: "english", name: "ภาษาอังกฤษ", icon: "📘", color: "bg-purple-500" },
  { id: "social", name: "สังคมศึกษา", icon: "🌎", color: "bg-yellow-500" }
];

export default function FastTutor() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => navigate("/")}
          className="mb-8 rounded-lg bg-white px-5 py-2 shadow hover:bg-slate-50"
        >
          ← กลับหน้าหลัก
        </button>

        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold">⚡ Fast Tutor</h1>
          <p className="mt-3 text-lg text-slate-600">
            เลือกวิชาที่ต้องการทดสอบความรู้
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              onClick={() => navigate(`/fast-tutor/${subject.id}`)}
              className="rounded-2xl bg-white p-8 text-left shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-4xl ${subject.color}`}>
                {subject.icon}
              </div>

              <h2 className="text-2xl font-bold">{subject.name}</h2>
              <p className="mt-2 text-slate-500">
                เริ่มทำแบบทดสอบ →
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

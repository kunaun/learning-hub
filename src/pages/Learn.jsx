import { useNavigate, useParams } from "react-router-dom";
import { getGrade, getSubject } from "../data/learningHubStructure";
import { getP5Subject } from "../data/p5Content";
import { getLessonDetail } from "../data/p5LessonDetails";

export default function Learn() {
  const { gradeId, subjectId, lessonIndex = "0" } = useParams();
  const navigate = useNavigate();
  const index = Number(lessonIndex);

  const grade = getGrade(gradeId);
  const subject = getSubject(subjectId);
  const content = gradeId === "p5" ? getP5Subject(subjectId) : null;
  const lesson = content?.lessons?.[index];
  const detail = getLessonDetail(subjectId, index);
  const hubPath = `/grade/${gradeId}/subject/${subjectId}`;

  if (!grade || !subject || !lesson) {
    return (
      <main className="hub-shell">
        <p>ไม่พบบทเรียน</p>
        <button className="back-button" onClick={() => navigate(hubPath)}>← กลับ</button>
      </main>
    );
  }

  const total = content.lessons.length;
  const go = (i) => {
    navigate(`${hubPath}/learn/${i}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <button onClick={() => navigate(hubPath)} className="mb-6 rounded-lg bg-white px-5 py-2 shadow hover:bg-slate-50">
          ← กลับ {subject.name}
        </button>

        {/* แถบเลือกบท */}
        <div className="mb-6 flex flex-wrap gap-2">
          {content.lessons.map((l, i) => (
            <button
              key={l.title}
              onClick={() => go(i)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                i === index ? "bg-blue-600 text-white" : "bg-white text-slate-600 hover:bg-blue-50"
              }`}
            >
              {i + 1}. {l.title}
            </button>
          ))}
        </div>

        <article className="rounded-3xl bg-white p-8 shadow-lg">
          <div className="flex items-center gap-4">
            <img src={`${import.meta.env.BASE_URL}mascot/ready.png`} alt="" className="h-24 w-auto object-contain" onError={(e) => (e.currentTarget.style.display = "none")} />
            <div>
              <div className="text-sm font-semibold text-blue-600">
                {subject.icon} {grade.label} • บทที่ {index + 1}/{total}
              </div>
              <h1 className="text-3xl font-bold">{lesson.title}</h1>
              <p className="mt-1 text-slate-600">{detail?.intro || lesson.summary}</p>
            </div>
          </div>

          {detail ? (
            <div className="mt-8 space-y-5">
              {detail.sections.map((sec, i) => (
                <section key={sec.heading} className="rounded-2xl border border-slate-200 p-5">
                  <h2 className="text-xl font-bold text-slate-800">
                    {i + 1}. {sec.heading}
                  </h2>
                  <p className="mt-2 leading-relaxed text-slate-700">{sec.body}</p>
                  {sec.examples.length > 0 && (
                    <ul className="mt-3 space-y-1 rounded-xl bg-amber-50 p-4 text-slate-700">
                      {sec.examples.map((ex) => (
                        <li key={ex}>💡 {ex}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="flex items-center gap-4 rounded-2xl bg-green-50 p-5">
                <img src={`${import.meta.env.BASE_URL}mascot/thinking.png`} alt="" className="h-20 w-auto object-contain" onError={(e) => (e.currentTarget.style.display = "none")} />
                <div>
                  <div className="font-bold text-green-700">📌 สรุป</div>
                  <p className="text-slate-700">{detail.summary}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="mt-8 rounded-2xl bg-slate-50 p-6 text-center text-slate-500">🚧 กำลังเตรียมเนื้อหาบทนี้</p>
          )}
        </article>

        <div className="mt-6 flex justify-between gap-3">
          <button
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="rounded-xl bg-white px-6 py-3 font-semibold shadow disabled:opacity-40"
          >
            ← บทก่อนหน้า
          </button>
          {index < total - 1 ? (
            <button onClick={() => go(index + 1)} className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow hover:bg-blue-700">
              บทถัดไป →
            </button>
          ) : (
            <button onClick={() => navigate(`${hubPath}/quiz`)} className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white shadow hover:bg-green-700">
              เรียนครบแล้ว ไปทำ Quiz 📝
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

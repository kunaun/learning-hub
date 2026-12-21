import { useNavigate, useParams } from "react-router-dom";
import lesson from "../data/social/buddhismAyutthaya";
export default function SocialSummary() {
 const navigate=useNavigate(); const {lessonId}=useParams();
 if(lessonId!=="buddhism-ayutthaya") return <div className="p-8">ไม่พบสรุปเนื้อหา</div>;
 return <div className="min-h-screen bg-slate-100 px-6 py-10"><div className="mx-auto max-w-4xl">
  <button onClick={()=>navigate("/social")} className="mb-8 rounded-xl bg-white px-4 py-2 shadow">← Social Studies</button>
  <header className="mb-10 text-center"><div className="text-6xl">📖</div><h1 className="mt-4 text-3xl font-bold">{lesson.summary.title}</h1><p className="mt-3 text-slate-600">{lesson.summary.description}</p></header>
  <div className="space-y-5">{lesson.summary.sections.map((s,i)=><section key={i} className="rounded-2xl bg-white p-6 shadow"><h2 className="text-xl font-bold">{s.title}</h2><p className="mt-3 leading-8 text-slate-700">{s.content}</p></section>)}
  <section className="rounded-2xl bg-amber-50 p-6"><h2 className="text-xl font-bold">💡 จำง่าย ๆ</h2><ul className="mt-3 list-disc space-y-2 pl-5">{lesson.summary.tips.map(t=><li key={t}>{t}</li>)}</ul></section></div>
  <button onClick={()=>navigate(`/social/${lessonId}`)} className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-semibold text-white">📝 เริ่มทำแบบฝึกหัด 25 ข้อ</button>
 </div></div>;
}
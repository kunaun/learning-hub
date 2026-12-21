import { useNavigate } from "react-router-dom";
const lessons = [
  { id: "religionAndEthics", icon: "🙏", title: "Religion & Ethics", description: "ศาสนาและจริยธรรม" },
  { id: "buddhism-ayutthaya", icon: "🪷", title: "พระพุทธศาสนาและอาณาจักรอยุธยา", description: "พระพุทธ พระธรรม พระสงฆ์ การปฏิบัติตน และประวัติศาสตร์อยุธยา" },
  { id: "civicsAndCulture", icon: "🏛️", title: "พลเมืองและวัฒนธรรม", description: "พลเมืองและวัฒนธรรม" },
  { id: "economics", icon: "💰", title: "เศรษฐศาสตร์", description: "เศรษฐศาสตร์" },
  { id: "history", icon: "📜", title: "ประวัติศาสตร์", description: "ประวัติศาสตร์" },
  { id: "geography", icon: "🌍", title: "ภูมิศาสตร์", description: "ภูมิศาสตร์" },
];
export default function Social() {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-slate-100"><div className="mx-auto max-w-6xl px-6 py-12">
    <button onClick={() => navigate("/")} className="mb-8 rounded-xl bg-white px-4 py-2 shadow">🏠 Home</button>
    <header className="mb-12 text-center"><h1 className="text-5xl font-bold">📜 Social Studies</h1><p className="mt-4 text-lg text-slate-600">เลือกหัวข้อที่ต้องการเรียน</p></header>
    <div className="grid gap-6 md:grid-cols-2">{lessons.map((lesson) => <div key={lesson.id} className="rounded-2xl bg-white p-6 shadow-lg">
      <div className="mb-5 text-5xl">{lesson.icon}</div><h2 className="text-2xl font-bold">{lesson.title}</h2><p className="mt-2 mb-6 text-slate-500">{lesson.description}</p>
      <div className="grid grid-cols-2 gap-3"><button onClick={() => navigate(`/social/${lesson.id}/summary`)} className="rounded-xl bg-emerald-500 py-3 font-semibold text-white">📖 สรุปเนื้อหา</button><button onClick={() => navigate(`/social/${lesson.id}`)} className="rounded-xl bg-blue-600 py-3 font-semibold text-white">📝 แบบฝึกหัด</button></div>
    </div>)}</div>
  </div></div>;
}
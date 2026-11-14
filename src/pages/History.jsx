import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearHistory, getHistory } from "../utils/scoreHistory";

const modeLabels = { fast: "Fast Tutor", prepM1: "เตรียมสอบ ม.1", quick: "Quick Test" };

function formatDate(iso) {
  return new Date(iso).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" });
}

function formatTime(sec) {
  if (sec == null) return "-";
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
}

export default function History() {
  const navigate = useNavigate();
  const [records, setRecords] = useState(() => getHistory());
  const [filterName, setFilterName] = useState("");

  const names = useMemo(() => [...new Set(records.map((r) => r.name))], [records]);
  const shown = filterName ? records.filter((r) => r.name === filterName) : records;

  const avg = shown.length
    ? Math.round((shown.reduce((s, r) => s + r.score / r.total, 0) / shown.length) * 100)
    : 0;

  function handleClear() {
    const who = filterName || "ทุกคน";
    if (!window.confirm(`ลบประวัติของ ${who} ใช่ไหม?`)) return;
    clearHistory(filterName || null);
    setRecords(getHistory());
    setFilterName("");
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate("/")}
          className="mb-6 rounded-lg bg-white px-5 py-2 shadow hover:bg-slate-50"
        >
          ← กลับหน้าหลัก
        </button>

        <h1 className="text-3xl font-bold">📊 ประวัติคะแนน</h1>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <select
            value={filterName}
            onChange={(e) => setFilterName(e.target.value)}
            className="rounded-lg border bg-white px-4 py-2"
          >
            <option value="">ทุกคน ({records.length} ครั้ง)</option>
            {names.map((n) => (
              <option key={n} value={n}>
                {n} ({records.filter((r) => r.name === n).length} ครั้ง)
              </option>
            ))}
          </select>
          {shown.length > 0 && (
            <span className="rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">
              คะแนนเฉลี่ย {avg}%
            </span>
          )}
          {records.length > 0 && (
            <button onClick={handleClear} className="ml-auto rounded-lg px-4 py-2 text-red-600 hover:bg-red-50">
              🗑️ ลบประวัติ
            </button>
          )}
        </div>

        {shown.length === 0 ? (
          <p className="mt-10 text-center text-slate-500">ยังไม่มีประวัติ ลองทำแบบทดสอบดูก่อนนะ</p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="p-3">วันที่</th>
                  <th className="p-3">ชื่อ</th>
                  <th className="p-3">ประเภท</th>
                  <th className="p-3">วิชา</th>
                  <th className="p-3">คะแนน</th>
                  <th className="p-3">เวลา</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((r) => {
                  const pct = Math.round((r.score / r.total) * 100);
                  return (
                    <tr key={r.id} className="border-t">
                      <td className="p-3 text-sm">{formatDate(r.date)}</td>
                      <td className="p-3 font-semibold">{r.name}</td>
                      <td className="p-3 text-sm">{modeLabels[r.mode] || r.mode}</td>
                      <td className="p-3">{r.subject}</td>
                      <td className={`p-3 font-bold ${pct >= 80 ? "text-green-600" : pct >= 50 ? "text-amber-600" : "text-red-600"}`}>
                        {r.score}/{r.total} ({pct}%)
                      </td>
                      <td className="p-3 font-mono text-sm">
                        {formatTime(r.timeUsed)} {r.timeUp && "⏰"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

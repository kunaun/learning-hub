// เก็บประวัติคะแนนไว้ใน localStorage ของเบราว์เซอร์ (อยู่ในเครื่องนี้เท่านั้น)
const KEY = "learningHub.scoreHistory";
const MAX_RECORDS = 500;

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function addHistory(record) {
  const list = [{ id: Date.now(), date: new Date().toISOString(), ...record }, ...getHistory()];
  localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX_RECORDS)));
}

export function clearHistory(name) {
  const list = name ? getHistory().filter((r) => r.name !== name) : [];
  localStorage.setItem(KEY, JSON.stringify(list));
}

import thai from './thai';
import math from './math';
import english from './english';
import social from './social';
import science from './science';

// เนื้อหาใหม่ (หัวข้อสอบกลางภาค ภาคเรียนที่ 2/2569) — แสดงก่อนบทเรียนเดิมของแต่ละวิชา
const p5MidLessons = { thai, math, english, social, science };

export function getMidLessons(subjectId) {
  return p5MidLessons[subjectId] || [];
}

export default p5MidLessons;

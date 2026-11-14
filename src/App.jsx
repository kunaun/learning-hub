import { HashRouter as BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Grade from './pages/Grade';
import SubjectHub from './pages/SubjectHub';
import Quiz from './pages/Quiz';
import GameZone from './pages/GameZone';
import FastTutor from './pages/FastTutor';
import './App.css';
import QuickTest from './pages/QuickTest';
import History from './pages/History';
import Learn from './pages/Learn';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/grade/:gradeId" element={<Grade />} />
        <Route path="/grade/:gradeId/subject/:subjectId" element={<SubjectHub />} />
        <Route path="/grade/:gradeId/subject/:subjectId/quiz" element={<Quiz />} />
        <Route path="/grade/:gradeId/subject/:subjectId/learn" element={<Learn />} />
        <Route path="/grade/:gradeId/subject/:subjectId/learn/:lessonIndex" element={<Learn />} />
        <Route path="/game" element={<GameZone />} />
        <Route path="/fast-tutor" element={<FastTutor />} />
        <Route path="/fast-tutor/:subjectId" element={<QuickTest />} />
        <Route path="/fast-tutor/:subjectId/quick-test" element={<QuickTest />} />
        <Route path="/prep-m1/:subjectId" element={<QuickTest mode="prepM1" />} />
        <Route path="/quick-test" element={<QuickTest />} />
        <Route path="/history" element={<History />} />
      </Routes>
      
    </BrowserRouter>
  );
}

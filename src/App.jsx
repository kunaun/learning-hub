import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import English from "./pages/English";
import Pronouns from "./pages/Pronouns";
import Tense from "./pages/Tense";
import Lesson from "./pages/Lesson";
import Science from "./pages/Science";
import Thai from "./pages/Thai";
import Social from "./pages/Social";
import Vocabulary from "./pages/Vocabulary";
import ScienceSummary from "./pages/ScienceSummary";
import ThaiSummary from "./pages/ThaiSummary";
import Math from "./pages/Math";
import MathSummary from "./pages/MathSummary";
import EnglishSummary from "./pages/EnglishSummary";
import SocialSummary from "./pages/SocialSummary";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/english" element={<English />} />


        <Route
          path="/english/:lessonId/summary"
          element={<EnglishSummary />}
        />

        <Route
          path="/lesson/:lessonId"
          element={<Lesson />}
        />

        <Route path="/science" element={<Science />} />
        <Route
          path="/science/:lessonId"
          element={<Lesson />}
        />
        <Route
        path="/science/:lessonId/summary"
        element={<ScienceSummary />}
        />

         <Route path="/thai" element={<Thai />} />
        <Route
          path="/thai/:lessonId"
          element={<Lesson />}
        />
        <Route
        path="/thai/:lessonId/summary"
        element={<ThaiSummary />}
        />

        <Route path="/math" element={<Math />} />
        <Route
          path="/math/:lessonId"
          element={<Lesson />}
        />
        <Route
        path="/math/:lessonId/summary"
        element={<MathSummary />}
        />


        <Route path="/social" element={<Social />} />
        <Route path="/social/:lessonId/summary" element={<SocialSummary />} />
        <Route
          path="/social/:lessonId"
          element={<Lesson />}
        />

        <Route path="/vocabulary" element={<Vocabulary />} />
        <Route path="/lesson/:lessonId" element={<Lesson />} />

      </Routes>
    </BrowserRouter>
  );
}
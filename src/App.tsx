import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "@/pages/HomePage";
import CountryPage from "@/pages/CountryPage";
import QuizPage from "@/pages/QuizPage";
import QuizPlayPage from "@/pages/QuizPlayPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/country/:id" element={<CountryPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/quiz/:level" element={<QuizPlayPage />} />
      </Routes>
    </Router>
  );
}

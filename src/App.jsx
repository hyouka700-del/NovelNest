import RegisterPage from "./page/RegisterPage";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import LandingPage from "./page/LandingPage";
import LoginPage from "./page/LoginPage";
import ReaderHome from "./page/ReaderHome";

function App() {
  return (
    <Routes>
      <Route path="/reader" element={<ReaderHome />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
}

export default App;

//abe jaa na
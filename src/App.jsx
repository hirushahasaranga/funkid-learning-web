import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Games from "./pages/Games";
import PlayQuiz from "./pages/PlayQuiz";
import Learn from "./pages/Learn";
import Dashboard from "./pages/Dashboard";
import AnimalGuessing from "./pages/AnimalGuessing";
import NumberGame from "./pages/NumberGame";
import ColorGame from "./pages/ColorGame";
import MemoryCards from "./pages/MemoryCards";
import WordMatch from "./pages/WordMatch";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<Games />} />
            <Route path="/play-quiz" element={<PlayQuiz />} />
            <Route path="/games/animal-guessing" element={<AnimalGuessing />} />
            <Route path="/games/number-game" element={<NumberGame />} />
            <Route path="/games/color-game" element={<ColorGame />} />
            <Route path="/games/memory-cards" element={<MemoryCards />} />
            <Route path="/games/word-match" element={<WordMatch />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>🌈 FunKid — Learning is Fun! Made with ❤️ for Kids</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;

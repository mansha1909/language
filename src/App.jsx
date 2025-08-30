import React, { useState } from "react";
import Header from "./components/Header.jsx";
import WordList from "./components/WordList.jsx";
import Quiz from "./components/Quiz.jsx";
import "./index.css";

function App() {
  const [language, setLanguage] = useState("Spanish");

  return (
    <div className="app-container">
      <Header />

      <div className="language-selector">
        <label>🌍 Choose a language: </label>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="Spanish">Spanish</option>
          <option value="French">French</option>
          <option value="German">German</option>
        </select>
      </div>

      <WordList language={language} />
      <Quiz language={language} />
    </div>
  );
}

export default App;

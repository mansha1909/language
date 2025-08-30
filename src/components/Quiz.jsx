import React, { useState } from "react";

const quizData = {
  Spanish: {
    question: "How do you say 'Thank you' in Spanish?",
    options: ["Hola", "Gracias", "Adiós"],
    answer: "Gracias",
  },
  French: {
    question: "How do you say 'Goodbye' in French?",
    options: ["Bonjour", "Merci", "Au revoir"],
    answer: "Au revoir",
  },
  German: {
    question: "How do you say 'Hello' in German?",
    options: ["Tschüss", "Hallo", "Danke"],
    answer: "Hallo",
  },
};

function Quiz({ language }) {
  const [selected, setSelected] = useState("");
  const [feedback, setFeedback] = useState("");

  const { question, options, answer } = quizData[language];

  const handleSubmit = () => {
    if (selected === answer) {
      setFeedback("✅ Correct!");
    } else {
      setFeedback("❌ Try again!");
    }
  };

  return (
    <div className="card">
      <h2>📝 Quiz</h2>
      <p>{question}</p>

      <div className="options">
        {options.map((opt, idx) => (
          <label key={idx} className="option">
            <input
              type="radio"
              name="quiz"
              value={opt}
              onChange={(e) => setSelected(e.target.value)}
            />
            {opt}
          </label>
        ))}
      </div>

      <button onClick={handleSubmit} className="btn">Submit</button>
      {feedback && <p className="feedback">{feedback}</p>}
    </div>
  );
}

export default Quiz;

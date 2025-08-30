import React from "react";

const words = {
  Spanish: ["Hola = Hello", "Gracias = Thank you", "Adiós = Goodbye"],
  French: ["Bonjour = Hello", "Merci = Thank you", "Au revoir = Goodbye"],
  German: ["Hallo = Hello", "Danke = Thank you", "Tschüss = Goodbye"],
};

function WordList({ language }) {
  return (
    <div className="card">
      <h2>📖 {language} Vocabulary</h2>
      <ul>
        {words[language].map((word, index) => (
          <li key={index}>{word}</li>
        ))}
      </ul>
    </div>
  );
}

export default WordList;

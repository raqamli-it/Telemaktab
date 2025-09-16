import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Interactive.css";

export default function Interactive() {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answer.trim() === "3") {
      setResult("✅ To‘g‘ri javob!");
    } else {
      setResult("❌ Xato, qaytadan urinib ko‘r!");
    }
  };

  return (
    <section className="interactive-section" id="interactive">
      <h2 className="section-title">Interaktiv mashg‘ulotlar</h2>

      {/* Mini Quiz */}
      <motion.div
        className="quiz-box"
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <h3>Mini-quiz</h3>
        <p>Masala: <b>3x + 2 = 11</b>. <br /> x = ?</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Javobni kiriting"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="quiz-input"
          />
          <button type="submit" className="btn primary">Yuborish</button>
        </form>
        {result && <p className="quiz-result">{result}</p>}
      </motion.div>

      {/* Animatsiyali grafik */}
      <motion.div
        className="graph-box"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h3>Grafik animatsiyasi</h3>
        <svg viewBox="0 0 200 100" width="100%" height="150">
          <polyline
            fill="none"
            stroke="blue"
            strokeWidth="2"
            points="0,80 40,60 80,40 120,20 160,40 200,80"
          />
        </svg>
      </motion.div>

      {/* O‘yin */}
      <motion.div
        className="game-box"
        whileHover={{ scale: 1.02 }}
      >
        <h3>Matematik tezlik</h3>
        <p>Tez hisoblash o‘yini tez orada qo‘shiladi 🚀</p>
      </motion.div>
    </section>
  );
}

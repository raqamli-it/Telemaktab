// src/components/Mathematicians.jsx
import React from "react";
import { motion } from "framer-motion";
import "./Mathematicians.css";

const mathematicians = [
  {
    name: "Al-Xorazmiy",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Khwarizmi_portrait.jpg/220px-Khwarizmi_portrait.jpg",
    quote: "Matematika – barcha fanlarning kaliti.",
  },
  {
    name: "Evklid",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Euklid.jpg/220px-Euklid.jpg",
    quote: "Geometriyada qisqa yo‘l yo‘q.",
  },
  {
    name: "Gauss",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Carl_Friedrich_Gauss.jpg/220px-Carl_Friedrich_Gauss.jpg",
    quote: "Matematika – fanlar malikasi.",
  },
  {
    name: "Isaac Newton",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Sir_Isaac_Newton_%281642-1727%29.jpg/220px-Sir_Isaac_Newton_%281642-1727%29.jpg",
    quote: "Agar men ko‘proqni ko‘rgan bo‘lsam, bu gigantlar yelkasi ustida turganim uchun.",
  },
  {
    name: "Leonhard Euler",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Leonhard_Euler.jpg/220px-Leonhard_Euler.jpg",
    quote: "Matematika tabiat tilidir.",
  },
];

export default function Mathematicians() {
  return (
    <section className="mathematicians-section" id="mathematicians">
      <h2 className="section-title">📚 Mashhur matematiklar</h2>
      <div className="mathematicians-grid">
        {mathematicians.map((m, i) => (
          <motion.div
            className="mathematician-card"
            key={i}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <img src={m.img} alt={m.name} className="mathematician-img" />
            <h3>{m.name}</h3>
            <p className="quote">“{m.quote}”</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

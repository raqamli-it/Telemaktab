import React from "react";
import { motion } from "framer-motion";
import Header from "./Header";
import "./MathPage.css";
import {
  FaTrophy,
  FaHistory,
  FaFire,
  FaBookOpen,
  FaChalkboardTeacher,
  FaLightbulb,
  FaNewspaper,
} from "react-icons/fa";
import { Link } from "react-router-dom";
// import Interactive from "../components/Interactive";
// import Mathematicians from "../components/Mathematicians";

export default function MathPage(): JSX.Element {
// Sinflar (1–12)
const classes = Array.from({ length: 12 }, (_, i) => ({
  title: `${i + 1}-sinf`,
  desc: `Matematika darslari: ${i + 1}-sinf uchun maxsus materiallar.`,
  icon: <FaBookOpen />,
}));

  // Asosiy yo‘nalishlar
  const categories = [
    { title: "Olimpiada masalalari", desc: "Qiyin va qiziqarli masalalar to‘plami.", icon: <FaTrophy /> },
    { title: "Qiziqarli matematika", desc: "O‘yinlar va noodatiy topshiriqlar.", icon: <FaLightbulb /> },
    { title: "Matematika tarixi", desc: "Buyuk matematiklar va ularning kashfiyotlari.", icon: <FaHistory /> },
    { title: "Olovli intervyular", desc: "Matematika bo‘yicha motivatsion suhbatlar.", icon: <FaFire /> },
    { title: "Yangiliklar", desc: "So‘nggi ilmiy yangiliklar va tadbirlar.", icon: <FaNewspaper /> },
  ];

  return (
    <div className="math-page">
      <Header />

      {/* HERO (intro) */}
      <section className="math-hero">
        <div className="math-hero-inner">
          <motion.div
            className="math-intro"
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="math-title">Matematika — tafakkur san’ati!</h1>
            <p className="math-lead">
              Bu yerda matematikani oson va qiziqarli usulda o‘rganasiz. Darslarimiz interaktiv,
              amaliy va bolalar uchun ham qulay.
            </p>

            <div className="math-cta-row">
              <a href="#classes" className="btn primary">Darslarni boshlash</a>
              <a href="#quiz" className="btn ghost">Tez test</a>
            </div>

            <div className="trust-row">
              <FaChalkboardTeacher className="trust-icon" />
              <div>
                <div className="trust-number">120+</div>
                <div className="trust-text">Interaktiv mashg‘ulotlar</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="math-visual"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            <div className="chalkboard">
              <svg className="formulas" viewBox="0 0 300 200">
                <text x="10" y="40" fontSize="20" fill="rgba(255,255,255,0.85)">√(x²+1) = ?</text>
                <text x="10" y="80" fontSize="18" fill="rgba(255,255,255,0.7)">∑ 1/n² = π²/6</text>
                <text x="10" y="120" fontSize="18" fill="rgba(255,255,255,0.6)">a² + b² = c²</text>
                <text x="10" y="160" fontSize="16" fill="rgba(255,255,255,0.5)">
                  f'(x) = lim h→0 (f(x+h)-f(x))/h
                </text>
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

{/* SINFLAR */}
<section className="math-classes">
  <h2 className="section-title">Sinflar</h2>
  <div className="classes-grid">
    {classes.map((c) => (
      <motion.div
        key={c.title}
        className="class-btn"
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        {/* <div className="class-icon">{c.icon}</div> */}
        <div className="class-title">{c.title}</div>
      </motion.div>
    ))}
  </div>
</section>


      {/* ASOSIY YO‘NALISHLAR */}
      <section className="math-categories" id="categories">
        <h2 className="section-title">Asosiy yo‘nalishlar</h2>
        <div className="cards-grid">
          {categories.map((c) => (
            <motion.article
              key={c.title}
              className="cat-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <div className="card-icon">{c.icon}</div>
              <div className="card-body">
                <h3 className="card-title">{c.title}</h3>
                <p className="card-desc">{c.desc}</p>
                <Link
                  to={`/math/${c.title.toLowerCase().replace(/\s+/g, "-")}`}
                  className="card-link"
                >
                  Ko‘proq o‘rganish →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* <Interactive />
      <Mathematicians /> */}
    </div>
  );
}

// src/pages/BiologyPage.tsx
import React from "react";
import { motion } from "framer-motion";
import Header from "./Header";
import "./MathPage.css"; // Hozircha MathPage.css ni qayta ishlatyapmiz, agar kerak bo‘lsa BiologyPage.css qilib ajratamiz
import {
  FaLeaf,
  FaMicroscope,
  FaDna,
  FaSeedling,
  FaHeartbeat,
  FaBookOpen,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function BiologyPage(): JSX.Element {
  // Sinflar (1–12)
  const classes = Array.from({ length: 12 }, (_, i) => ({
    title: `${i + 1}-sinf`,
    desc: `Biologiya darslari: ${i + 1}-sinf uchun maxsus materiallar.`,
  }));

  // Asosiy yo‘nalishlar
  const categories = [
    { title: "Hujayra va DNK", desc: "Mikroskop ostidagi hayot sirlari.", icon: <FaMicroscope /> },
    { title: "Genetika", desc: "Irsiyat va nasl haqida qiziqarli ma’lumotlar.", icon: <FaDna /> },
    { title: "O‘simliklar olami", desc: "Fotosintez va o‘simliklarning ahamiyati.", icon: <FaSeedling /> },
    { title: "Hayvonot dunyosi", desc: "Turli hayvonlarning yashash tarzi.", icon: <FaLeaf /> },
    { title: "Inson organizmi", desc: "Organlar, tizimlar va sog‘lom turmush.", icon: <FaHeartbeat /> },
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
            <h1 className="math-title">Biologiya — hayot ilmi!</h1>
            <p className="math-lead">
              Bu yerda biologiyani qiziqarli va amaliy tarzda o‘rganasiz. Hujayralardan tortib
              butun ekotizimgacha bo‘lgan sirlar ochiladi.
            </p>

            <div className="math-cta-row">
              <a href="#classes" className="btn primary">Darslarni boshlash</a>
              <a href="#quiz" className="btn ghost">Tez test</a>
            </div>

            <div className="trust-row">
              <FaBookOpen className="trust-icon" />
              <div>
                <div className="trust-number">90+</div>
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
                <text x="10" y="40" fontSize="20" fill="rgba(255,255,255,0.85)">🌱 Fotosintez</text>
                <text x="10" y="80" fontSize="18" fill="rgba(255,255,255,0.7)">🧬 DNK → RNK → Oqsil</text>
                <text x="10" y="120" fontSize="18" fill="rgba(255,255,255,0.6)">❤️ Yurak 4 bo‘lmadan iborat</text>
                <text x="10" y="160" fontSize="16" fill="rgba(255,255,255,0.5)">
                  🔬 Hujayra = hayotning asosiy birligi
                </text>
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SINFLAR */}
      <section className="math-classes" id="classes">
        <h2 className="section-title">Sinflar</h2>
        <div className="classes-grid">
          {classes.map((c) => (
            <motion.div
              key={c.title}
              className="class-btn"
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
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
                  to={`/biology/${c.title.toLowerCase().replace(/\s+/g, "-")}`}
                  className="card-link"
                >
                  Ko‘proq o‘rganish →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

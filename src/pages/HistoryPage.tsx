// src/pages/HistoryPage.tsx
import React from "react";
import { motion } from "framer-motion";
import Header from "./Header";
import "./MathPage.css"; // umumiy style
import {
  FaLandmark,
  FaScroll,
  FaCrown,
  FaGlobe,
  FaMonument,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function HistoryPage(): JSX.Element {
  // Sinflar (1–12)
  const classes = Array.from({ length: 12 }, (_, i) => ({
    title: `${i + 1}-sinf`,
    desc: `Tarix fanidan ${i + 1}-sinf uchun maxsus darslar.`,
  }));

  // Asosiy yo‘nalishlar
  const categories = [
    { title: "Qadimgi sivilizatsiyalar", desc: "Misr, Bobil, Xitoy va boshqa qadimgi davlatlar.", icon: <FaMonument /> },
    { title: "O‘rta asrlar", desc: "Saltanatlar, madaniyat va ilm-fan taraqqiyoti.", icon: <FaCrown /> },
    { title: "Yangi davr", desc: "Renessans, buyuk kashfiyotlar va inqiloblar.", icon: <FaScroll /> },
    { title: "XX asr", desc: "Ikki jahon urushi, mustaqillik harakatlari.", icon: <FaLandmark /> },
    { title: "Jahon tarixi", desc: "Davlatlararo munosabatlar va global tarixiy jarayonlar.", icon: <FaGlobe /> },
  ];

  return (
    <div className="math-page">
      <Header />

      {/* HERO */}
      <section className="math-hero">
        <div className="math-hero-inner">
          <motion.div
            className="math-intro"
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="math-title">Tarix — O‘tmishdan saboq</h1>
            <p className="math-lead">
              Tarix insoniyatning o‘tmishi, buguni va kelajagini tushunishga
              yordam beradi. Bu yerda siz dunyo tarixining eng muhim davrlari
              haqida ma’lumot olasiz.
            </p>

            <div className="math-cta-row">
              <a href="#classes" className="btn primary">Darslarni boshlash</a>
              <a href="#quiz" className="btn ghost">Tez test</a>
            </div>

            <div className="trust-row">
              <FaLandmark className="trust-icon" />
              <div>
                <div className="trust-number">5000+</div>
                <div className="trust-text">Yillik tarixiy voqealar</div>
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
                <text x="10" y="40" fontSize="20" fill="rgba(255,255,255,0.85)">
                  🏛 Qadimgi Rim
                </text>
                <text x="10" y="80" fontSize="18" fill="rgba(255,255,255,0.7)">
                  📜 O‘rta asrlar
                </text>
                <text x="10" y="120" fontSize="18" fill="rgba(255,255,255,0.6)">
                  ⚔️ 1914–1945
                </text>
                <text x="10" y="160" fontSize="16" fill="rgba(255,255,255,0.5)">
                  🌍 Mustaqillik davrlari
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
                  to={`/history/${c.title.toLowerCase().replace(/\s+/g, "-")}`}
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

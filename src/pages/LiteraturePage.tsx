// src/pages/LiteraturePage.tsx
import React from "react";
import { motion } from "framer-motion";
import Header from "./Header";
import "./MathPage.css"; // umumiy style
import {
  FaFeatherAlt,
  FaBook,
  FaPenFancy,
  FaLanguage,
  FaStar,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function LiteraturePage(): JSX.Element {
  // Sinflar (1–11, chunki O‘zbekistonda maktab 11-sinfgacha)
  const classes = Array.from({ length: 11 }, (_, i) => ({
    title: `${i + 1}-sinf`,
    desc: `Ona tili va Adabiyot ${i + 1}-sinf uchun maxsus darslar.`,
  }));

  // Asosiy yo‘nalishlar
  const categories = [
    { title: "Ona tili", desc: "Grammatika, imlo va nutq madaniyati.", icon: <FaLanguage /> },
    { title: "Adabiyot", desc: "She’rlar, hikoyalar va romanning go‘zalligi.", icon: <FaBook /> },
    { title: "Buyuk adiblar", desc: "Alisher Navoiy, Abdulla Qodiriy, Cho‘lpon va boshqalar.", icon: <FaFeatherAlt /> },
    { title: "Ijodiy yozuv", desc: "Insho, esse va ijodiy topshiriqlar.", icon: <FaPenFancy /> },
    { title: "O‘zbek xalq og‘zaki ijodi", desc: "Dostonlar, maqollar va xalq og‘zaki merosi.", icon: <FaStar /> },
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
            <h1 className="math-title">Ona tili va Adabiyot — milliy merosimiz</h1>
            <p className="math-lead">
              Til — millatning ko‘zgusi, adabiyot esa qalbi. Bu sahifada siz
              o‘zbek tilining go‘zalligi, adabiyotimizning bebaho durdonalari
              bilan tanishasiz.
            </p>

            <div className="math-cta-row">
              <a href="#classes" className="btn primary">Darslarni boshlash</a>
              <a href="#quiz" className="btn ghost">Tez test</a>
            </div>

            <div className="trust-row">
              <FaFeatherAlt className="trust-icon" />
              <div>
                <div className="trust-number">1000+</div>
                <div className="trust-text">Adabiy asarlar va matnlar</div>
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
                  📖 Navoiy — Xamsa
                </text>
                <text x="10" y="80" fontSize="18" fill="rgba(255,255,255,0.7)">
                  ✍️ Cho‘lpon — Kecha va Kunduz
                </text>
                <text x="10" y="120" fontSize="18" fill="rgba(255,255,255,0.6)">
                  📚 Abdulla Qodiriy — O‘tkan kunlar
                </text>
                <text x="10" y="160" fontSize="16" fill="rgba(255,255,255,0.5)">
                  🌿 Maqollar va dostonlar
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
                  to={`/literature/${c.title.toLowerCase().replace(/\s+/g, "-")}`}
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

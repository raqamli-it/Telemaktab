// src/pages/LanguagesPage.tsx
import React from "react";
import { motion } from "framer-motion";
import Header from "./Header";
import "./MathPage.css"; // umumiy style
import {
  FaGlobeAmericas,
  FaLanguage,
  FaBook,
  FaMicrophone,
  FaRegSmile,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function LanguagesPage(): JSX.Element {
  // Sinflar (1–11, O‘zbekistonda maktab 11-sinfgacha)
  const classes = Array.from({ length: 11 }, (_, i) => ({
    title: `${i + 1}-sinf`,
    desc: `Chet tillar ${i + 1}-sinf uchun darslar.`,
  }));

  // Asosiy yo‘nalishlar
  const categories = [
    { title: "Ingliz tili", desc: "Grammar, speaking, listening va writing bo‘yicha darslar.", icon: <FaGlobeAmericas /> },
    { title: "Rus tili", desc: "Til o‘rganish: grammatika, suhbat va matn bilan ishlash.", icon: <FaLanguage /> },
    { title: "So‘z boyligi", desc: "Lug‘atlar, yangi so‘zlar va sinonimlar to‘plami.", icon: <FaBook /> },
    { title: "Speaking Club", desc: "Og‘zaki nutqni rivojlantirish uchun interaktiv mashg‘ulotlar.", icon: <FaMicrophone /> },
    { title: "Qiziqarli mashg‘ulotlar", desc: "O‘yinlar, viktorinalar va real hayotdan misollar.", icon: <FaRegSmile /> },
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
            <h1 className="math-title">Chet tillar — yangi dunyoga eshik!</h1>
            <p className="math-lead">
              Ingliz va rus tillarini o‘rganish orqali siz bilim, texnologiya va
              madaniyat olamiga kirib borasiz. Bu sahifa til o‘rganishni
              osonlashtiradi.
            </p>

            <div className="math-cta-row">
              <a href="#classes" className="btn primary">Darslarni boshlash</a>
              <a href="#quiz" className="btn ghost">Tez test</a>
            </div>

            <div className="trust-row">
              <FaGlobeAmericas className="trust-icon" />
              <div>
                <div className="trust-number">500+</div>
                <div className="trust-text">Interaktiv mashqlar</div>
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
                  Hello — Привет
                </text>
                <text x="10" y="80" fontSize="18" fill="rgba(255,255,255,0.7)">
                  How are you? — Как дела?
                </text>
                <text x="10" y="120" fontSize="18" fill="rgba(255,255,255,0.6)">
                  Book — Книга
                </text>
                <text x="10" y="160" fontSize="16" fill="rgba(255,255,255,0.5)">
                  Thank you — Спасибо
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
                  to={`/languages/${c.title.toLowerCase().replace(/\s+/g, "-")}`}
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

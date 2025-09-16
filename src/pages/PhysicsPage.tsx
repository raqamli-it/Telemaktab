import React from "react";
import { motion } from "framer-motion";
import Header from "./Header";
import "./MathPage.css"; // bir xil style ishlatsak ham bo‘ladi
import {
  FaAtom,
  FaBolt,
  FaMagnet,
  FaMicroscope,
  FaGlobe,
  FaChalkboardTeacher,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function PhysicsPage(): JSX.Element {
  // Sinflar (1–12)
  const classes = Array.from({ length: 12 }, (_, i) => ({
    title: `${i + 1}-sinf`,
    desc: `Fizika darslari: ${i + 1}-sinf uchun maxsus materiallar.`,
  }));

  // Asosiy yo‘nalishlar
  const categories = [
//     { title: "Mexanika", desc: "Harakat, kuch va energiya qonunlari.", icon: <FaBolt /> },
//     { title: "Elektr va Magnit", desc: "Elektr toki, magnit maydonlari va ularning ta’siri.", icon: <FaMagnet /> },
//     { title: "Atom va Yadro fizika", desc: "Atom tuzilishi, radioaktivlik va yadroviy energiya.", icon: <FaAtom /> },
//     { title: "Optika", desc: "Yorug‘lik, linzalar va optik hodisalar.", icon: <FaMicroscope /> },
//     { title: "Astrofizika", desc: "Koinot, yulduzlar va galaktikalar haqida fan.", icon: <FaGlobe /> },
        { title: "Olimpiada masalalari", desc: "Qiyin va qiziqarli masalalar to‘plami.", icon: <FaBolt /> },
        { title: "Qiziqarli fizika", desc: "O‘yinlar va noodatiy topshiriqlar.", icon: <FaMagnet /> },
        { title: "Fizika tarixi", desc: "Buyuk fiziklar va ularning kashfiyotlari.", icon: <FaAtom /> },
        { title: "Olovli intervyular", desc: "Fizika bo‘yicha motivatsion suhbatlar.", icon: <FaMicroscope /> },
        { title: "Yangiliklar", desc: "So‘nggi ilmiy yangiliklar va tadbirlar.", icon: <FaGlobe /> },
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
            <h1 className="math-title">Fizika — tabiat qonunlari ilmi!</h1>
            <p className="math-lead">
              Fizika sizga tabiat hodisalarini tushunish imkonini beradi. 
              Harakat, elektr, atom va koinot sirlarini shu yerda o‘rganasiz.
            </p>

            <div className="math-cta-row">
              <a href="#classes" className="btn primary">Darslarni boshlash</a>
              <a href="#quiz" className="btn ghost">Tez test</a>
            </div>

            <div className="trust-row">
              <FaChalkboardTeacher className="trust-icon" />
              <div>
                <div className="trust-number">80+</div>
                <div className="trust-text">Interaktiv tajribalar</div>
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
                <text x="10" y="40" fontSize="20" fill="rgba(255,255,255,0.85)">F = ma</text>
                <text x="10" y="80" fontSize="18" fill="rgba(255,255,255,0.7)">E = mc²</text>
                <text x="10" y="120" fontSize="18" fill="rgba(255,255,255,0.6)">V = IR</text>
                <text x="10" y="160" fontSize="16" fill="rgba(255,255,255,0.5)">
                  λ = h/p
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
                  to={`/physics/${c.title.toLowerCase().replace(/\s+/g, "-")}`}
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

// src/App.tsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import StarsBackground from "./StarsBackground";
import "./TextNature.css";
import { FaFacebook, FaInstagram, FaTelegram, FaYoutube, FaTiktok } from "react-icons/fa";
import { SiThreads } from "react-icons/si"; // Threads ikonkasi
import "./Header.css";
import MathPage from "./pages/MathPage";
import PhysicsPage from "./pages/PhysicsPage";
import BiologyPage from "./pages/BiologyPage";
import ChemistryPage from "./pages/ChemistryPage";
import AstroGeoPage from "./pages/AstroGeoPage";
import HistoryPage from "./pages/HistoryPage";
import LiteraturePage from "./pages/LiteraturePage";
import LanguagesPage from "./pages/LanguagesPage";
import BizPage from "./pages/BizPage";

// import { NavLink } from "react-router-dom";
import Header from "./pages/Header";


const WORD = "TELEMAKTAB";
const SYMBOLS = [
  "√","∑","∫","π","∞","≈","≥","≤","∂","∆","θ","λ","σ","β","µ","φ","ψ",
  "E=mc²","a²+b²=c²"
];

const LEFT_SUBJECTS = ["Matematika", "Fizika", "Biologiya", "Kimyo"];
const RIGHT_SUBJECTS = ["Astronomiya Geografiya", "Tarix", "Ona tili Adabiyot", "Chet tillar"];

export default function App(): JSX.Element {
  const [floating, setFloating] = useState<Array<any>>([]);

  useEffect(() => {
    const COUNT = 80;
    const items = Array.from({ length: COUNT }).map(() => ({
      id: Math.random().toString(36).slice(2, 9),
      char: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      left: Math.random() * 100,
      top: Math.random() * 100,
      dur: 8 + Math.random() * 22,
      delay: -Math.random() * 6,
      scale: 0.8 + Math.random() * 1.8,
      rot: -45 + Math.random() * 90,
      opacity: 0.15 + Math.random() * 0.4,
    }));
    setFloating(items);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Home (asosiy) sahifa */}
        <Route path="/physics" element={<PhysicsPage />} />
        <Route path="/biology" element={<BiologyPage />} />
        <Route path="/chemistry" element={<ChemistryPage />} />
        <Route path="/astrogeo" element={<AstroGeoPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/literature" element={<LiteraturePage />} />
        <Route path="/languages" element={<LanguagesPage />} />
        <Route path="/biz" element={<BizPage />} />






        <Route
          path="/"
          element={
            <div className="hero">
              <StarsBackground />

             {/* Navbar */}
      <Header />



              {/* Formulalar uchib yurishi */}
              <div className="floating-wrap" aria-hidden>
                {floating.map(it => (
                  <motion.div
                    key={it.id}
                    className="floating-item"
                    style={{
                      left: `${it.left}%`,
                      top: `${it.top}%`,
                      fontSize: `${10 + it.scale * 20}px`,
                      opacity: it.opacity,
                      transform: `rotate(${it.rot}deg)`,
                      position: "absolute",
                    }}
                    animate={{
                      x: [0, (Math.random() > 0.5 ? 1 : -1) * 200],
                      y: [0, (Math.random() > 0.5 ? 1 : -1) * 200],
                      rotate: [it.rot, it.rot + 360],
                    }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "mirror",
                      duration: it.dur,
                      ease: "easeInOut",
                      delay: it.delay,
                    }}
                  >
                    {it.char}
                  </motion.div>
                ))}
              </div>

              {/* Fanlar — Planetalar */}
              <div className="planets-wrap" aria-hidden>
                {LEFT_SUBJECTS.map((subj, i) => {
                  const COLORS = [
                    { bg: "radial-gradient(circle at 30% 30%, #FF6B6B, #8B0000)", glow: "rgba(255,107,107,0.8)" },
                    { bg: "radial-gradient(circle at 30% 30%, #4ECDC4, #00695c)", glow: "rgba(78,205,196,0.8)" },
                    { bg: "radial-gradient(circle at 30% 30%, #FFD93D, #b8860b)", glow: "rgba(255,217,61,0.8)" },
                    { bg: "radial-gradient(circle at 30% 30%, #6A5ACD, #2c1a7a)", glow: "rgba(106,90,205,0.8)" },
                  ];
                  return (
                    <motion.div
                      key={`L${i}`}
                      className="planet left"
                      style={{
                        width: 120,
                        height: 120,
                        lineHeight: "120px",
                        top: `${10 + i * 22}%`,
                        left: "3%",
                        background: COLORS[i].bg,
                        color: "#fff",
                        borderRadius: "50%",
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: "14px",
                        position: "absolute",
                      }}
                      initial={{ y: -300 - i * 150, opacity: 0, scale: 0.5 }}
                      animate={{
                        y: 0,
                        opacity: 1,
                        scale: [1, 1.06, 1],
                        boxShadow: [
                          `0 0 25px ${COLORS[i].glow}, 0 0 60px ${COLORS[i].glow}`,
                          `0 0 45px ${COLORS[i].glow}, 0 0 90px ${COLORS[i].glow}`,
                          `0 0 25px ${COLORS[i].glow}, 0 0 60px ${COLORS[i].glow}`,
                        ],
                      }}
                      transition={{
                        y: { type: "spring", stiffness: 120, damping: 16, delay: i * 0.5 },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                        boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                      }}
                    >
                      <span>{subj}</span>
                    </motion.div>
                  );
                })}

                {RIGHT_SUBJECTS.map((subj, i) => {
                  const COLORS = [
                    { bg: "radial-gradient(circle at 30% 30%, #1E90FF, #00008B)", glow: "rgba(30,144,255,0.8)" },
                    { bg: "radial-gradient(circle at 30% 30%, #32CD32, #006400)", glow: "rgba(50,205,50,0.8)" },
                    { bg: "radial-gradient(circle at 30% 30%, #FF69B4, #8B004B)", glow: "rgba(255,105,180,0.8)" },
                    { bg: "radial-gradient(circle at 30% 30%, #FFA500, #FF4500)", glow: "rgba(255,165,0,0.8)" },
                  ];
                  return (
                    <motion.div
                      key={`R${i}`}
                      className="planet right"
                      style={{
                        width: 120,
                        height: 120,
                        lineHeight: "20px",
                        top: `${10 + i * 22}%`,
                        right: "3%",
                        background: COLORS[i].bg,
                        color: "#fff",
                        padding:"10px",
                        borderRadius: "50%",
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: "14px",
                        position: "absolute",
                      }}
                      initial={{ y: -300 - i * 150, opacity: 0, scale: 0.5 }}
                      animate={{
                        y: 0,
                        opacity: 1,
                        scale: [1, 1.06, 1],
                        boxShadow: [
                          `0 0 25px ${COLORS[i].glow}, 0 0 60px ${COLORS[i].glow}`,
                          `0 0 45px ${COLORS[i].glow}, 0 0 90px ${COLORS[i].glow}`,
                          `0 0 25px ${COLORS[i].glow}, 0 0 60px ${COLORS[i].glow}`,
                        ],
                      }}
                      transition={{
                        y: { type: "spring", stiffness: 120, damping: 16, delay: i * 0.5 },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                        boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                      }}
                    >
                      <span>{subj}</span>
                    </motion.div>
                  );
                })}
              </div>

              <div className="center">
                {/* TELEMAKTAB so‘zi yuqoridan tushib kelishi */}
                <motion.div
                  className="nature-word"
                  initial={{ y: -300, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                >
                  {WORD.split("").map((ch, i) => (
                    <motion.span
                      key={i}
                      className="nature-letter big-title"
                      initial={{ y: -50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: i * 0.2 }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Reklama matni */}
                <div className="text-section">
                  <motion.p className="hero-text" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 1 }}>
                    Farzandingizdan telefonni tortib olmang — uni kelajakka yo‘naltiring!
                  </motion.p>

                  <motion.p className="hero-subtext" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3, duration: 1 }}>
                    Telefon va kompyuter — nafaqat o‘yin, balki ta’lim vositasi.
                  </motion.p>
                </div>

                {/* Afzallik kartalari */}
                <div className="features">
                  {[
                    { title: "📱 Raqamli ta’lim", desc: "Telefon va kompyuterdan foydali foydalanishni o‘rganadi." },
                    { title: "💻 IT ko‘nikmalar", desc: "Kelajak kasblari — dasturlash va texnologiyalarni egallash." },
                    { title: "🌐 Onlayn qulaylik", desc: "Uyda o‘tirib zamonaviy ta’lim olish imkoniyati." }
                  ].map((item, i) => (
                    <motion.div key={i} className="feature-card" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 4 + i * 0.5 }}>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>

                      <div className="stars">
                        {Array.from({ length: 12 }).map((_, idx) => <span key={idx} className="star" />)}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Footer — ijtimoiy tarmoqlar */}
                <footer className="social-footer">
                  <motion.a href="https://t.me" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="social-icon telegram"
                  >
                    <FaTelegram />
                  </motion.a>

                  <motion.a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="social-icon facebook"
                  >
                    <FaFacebook />
                  </motion.a>

                  <motion.a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="social-icon instagram"
                  >
                    <FaInstagram />
                  </motion.a>

                  <motion.a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="social-icon youtube"
                  >
                    <FaYoutube />
                  </motion.a>

                  <motion.a href="https://www.threads.net" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="social-icon threads"
                  >
                    <SiThreads />
                  </motion.a>

                  <motion.a href="https://tiktok.com" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="social-icon tiktok"
                  >
                    <FaTiktok />
                  </motion.a>
                </footer>
              </div>
            </div>
          }
        />

        {/* Matematika sahifasi */}
        <Route path="/math" element={<MathPage />} />

        {/* Biz haqimizda (misol) */}
        <Route path="/biz" element={<div style={{ padding: 40, color: "white" }}><h1>Biz haqimizda</h1></div>} />
      </Routes>
    </BrowserRouter>
  );
}

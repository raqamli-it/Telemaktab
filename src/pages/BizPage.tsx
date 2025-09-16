// src/pages/BizPage.tsx
import React from "react";
import { motion } from "framer-motion";
import Header from "./Header";
import "./BizPage.css";
import { FaUsers, FaLaptopCode, FaRocket, FaHandsHelping } from "react-icons/fa";

export default function BizPage(): JSX.Element {
  return (
    <div className="biz-page">
      <Header />

      {/* HERO */}
      <section className="biz-hero">
        <motion.div
          className="biz-hero-inner"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="biz-title">Biz haqimizda</h1>
          <p className="biz-subtitle">
            Biz — zamonaviy ta’limni yoshlar hayotiga olib kirayotgan jamoamiz.  
            Maqsadimiz — farzandlarimizni texnologiya va bilim orqali kelajakka yo‘naltirish.
          </p>
        </motion.div>
      </section>

      {/* MISSIYA */}
      <section className="biz-mission">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Bizning missiyamiz
        </motion.h2>
        <motion.p
          className="mission-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          “Farzandingizdan telefonni tortib olmang — uni kelajakka yo‘naltiring!”
        </motion.p>
      </section>

      {/* AFZALLIKLAR */}
      <section className="biz-features">
        <div className="features-grid">
          {[
            { icon: <FaUsers />, title: "Professional jamoa", desc: "O‘z sohasida tajribaga ega ustozlar." },
            { icon: <FaLaptopCode />, title: "IT va Ta’lim", desc: "Dasturlash, matematika va zamonaviy fanlar." },
            { icon: <FaRocket />, title: "Kelajak kasblari", desc: "O‘quvchilarni XXI asr ko‘nikmalariga tayyorlaymiz." },
            { icon: <FaHandsHelping />, title: "Doimiy qo‘llab-quvvatlash", desc: "Har bir o‘quvchiga individual yondashuv." },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="feature-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* JAMOA */}
      <section className="biz-team">
        <h2 className="section-title">Bizning jamoa</h2>
        <div className="team-grid">
          {[
            { name: "Yahyo", role: "Founder & Mentor", img: "/images/team1.webp" },
            { name: "Dilshod", role: "Frontend Developer", img: "/images/team2.webp" },
            { name: "Aziza", role: "Content Creator", img: "/images/team3.webp" },
          ].map((member, i) => (
            <motion.div
              key={i}
              className="team-card"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <img src={member.img} alt={member.name} className="team-img" />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="biz-cta">
        <motion.div
          className="cta-inner"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Biz bilan bog‘laning</h2>
          <p>O‘quvchilar uchun eng yaxshi ta’limni birgalikda yarataylik!</p>
          <a href="/contact" className="btn primary">Bog‘lanish</a>
        </motion.div>
      </section>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function StarsBackground() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const newStars = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      dur: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }));
    setStars(newStars);
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "35vh", // faqat yuqori qism
        overflow: "hidden",
        zIndex: 2,
        pointerEvents: "none",
      }}
    >
      {stars.map((s) => (
        <motion.div
          key={s.id}
          style={{
            position: "absolute",
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: "50%",
            background: "#fff",
            boxShadow: `0 0 ${s.size * 4}px rgba(255,255,255,0.9)`,
          }}
          animate={{ opacity: [0.15, 1, 0.15] }}
          transition={{
            duration: s.dur,
            repeat: Infinity,
            delay: s.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

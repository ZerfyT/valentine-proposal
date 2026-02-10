"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

// Floating Hearts Component
const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: Date.now(),
          left: Math.random() * 100,
          animationDuration: Math.random() * 3 + 4,
          opacity: Math.random() * 0.5 + 0.3,
        },
      ]);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // Use a fixed cleanup to remove old hearts to prevent memory leaks
  useEffect(() => {
    const cleanup = setInterval(() => {
      setHearts((prev) => prev.filter((h) => Date.now() - h.id < 6000));
    }, 1000);
    return () => clearInterval(cleanup);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: heart.opacity }}
          transition={{ duration: heart.animationDuration, ease: "linear" }}
          className="absolute text-pink-300 text-2xl"
          style={{ left: `${heart.left}%` }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const yesButtonSize = noCount * 4 + 16;

  const noBtnRef = useRef(null);

  const handleNoClick = () => {
    if (typeof window === "undefined" || !noBtnRef.current) return;

    const btnRect = noBtnRef.current.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;

    const screenW = window.innerWidth;
    const screenH = window.innerHeight;
    const padding = 20;

    const originX = btnRect.left - noButtonPos.x;
    const originY = btnRect.top - noButtonPos.y;

    const minFx = padding;
    const maxFx = screenW - btnWidth - padding;

    const minFy = padding;
    const maxFy = screenH - btnHeight - padding;

    const randomFx = Math.random() * (maxFx - minFx) + minFx;
    const randomFy = Math.random() * (maxFy - minFy) + minFy;

    const nextX = randomFx - originX;
    const nextY = randomFy - originY;

    setNoButtonPos({ x: nextX, y: nextY });
    setNoCount(noCount + 1);
  };

  const handleYesClick = async () => {
    setYesPressed(true);
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    // Send email
    try {
      await fetch("/api/send", { method: "POST" });
    } catch (e) {
      console.error("Failed to send email notification", e);
    }
  };

  const getNoButtonText = () => {
    const phrases = [
      "No", "Are you sure?", "Really sure?", "Think again!", "Last chance!",
      "Surely not?", "You might regret this!", "Give it another thought!",
      "Are you absolutely sure?", "This could be a mistake!", "Have a heart!",
      "Don't be so cold!", "Change of mind?", "Is that your final answer?",
      "You're breaking my heart ;(", "Please say yes!", "I promise it'll be fun!",
      "Don't make me sad!", "Let's make memories together!", "You won't regret it!",
      "Be my Valentine!", "Say yes for a surprise!", "Your heart will thank you!",
      "Don't let this chance slip away!", "You + Me = ❤️", "I believe in us!",
      "Let's write our love story!",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  if (!isClient) return null; // Prevent hydration mismatch

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4 overflow-hidden">
      <FloatingHearts />

      <motion.main
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="glass relative z-10 flex flex-col items-center justify-center p-8 md:p-12 rounded-3xl shadow-2xl max-w-2xl w-full mx-4 text-center border-white/50"
      >
        <AnimatePresence mode="wait">
          {yesPressed ? (
            <motion.div
              key="success"
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="flex flex-col items-center"
            >
              <motion.img
                src="https://media.tenor.com/KGnViErYaD8AAAAi/abra%C3%A7ourso.gif"
                alt="Happy Bears"
                className="w-64 h-64 object-cover rounded-full shadow-lg mb-6 border-4 border-white"
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
              />
              <h1 className="text-5xl md:text-6xl font-bold font-display text-pink-600 mb-4 drop-shadow-sm">
                Yay!!! See you on the 14th! ❤️
              </h1>
              <p className="text-xl text-pink-800 font-sans opacity-90">
                I knew you'd say yes! 😉
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="proposal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center w-full"
            >
              <div className="relative mb-8 group">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <img
                  src="https://media.tenor.com/ZhNxfL0GmoMAAAAi/mocha-bear-hearts.gif"
                  alt="Cute Bear"
                  className="relative w-48 h-48 object-contain drop-shadow-md transform transition-transform group-hover:scale-105 duration-300"
                />
              </div>

              <h1 className="text-5xl md:text-6xl font-bold font-display text-pink-600 mb-8 leading-tight drop-shadow-sm">
                Will you be my Valentine?
              </h1>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full relative h-32 md:h-20">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    scale: [1, 1.05, 1],
                    boxShadow: [
                      "0 0 0 0 rgba(34, 197, 94, 0.7)",
                      "0 0 0 10px rgba(34, 197, 94, 0)",
                      "0 0 0 0 rgba(34, 197, 94, 0)"
                    ]
                  }}
                  transition={{
                    scale: { duration: 0.2 },
                    boxShadow: { duration: 1.5, repeat: Infinity }
                  }}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-full shadow-lg duration-200 flex items-center gap-2 z-10"
                  style={{ fontSize: `${yesButtonSize}px` }}
                  onClick={handleYesClick}
                >
                  <span>Yes</span>
                  <span className="text-xl">💖</span>
                </motion.button>

                <motion.button
                  ref={noBtnRef}
                  animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                  transition={{ rotate: { duration: 0.3, ease: "easeInOut" } }}
                  onClick={handleNoClick}
                  className="bg-white/80 backdrop-blur-sm text-pink-500 border-2 border-pink-200 hover:bg-pink-50 hover:border-pink-400 font-bold py-4 px-8 rounded-full shadow-lg duration-200 whitespace-nowrap z-50"
                  whileHover={{ scale: 1.1, rotate: Math.random() * 10 - 5 }}
                >
                  {getNoButtonText()}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.main>

      <div className="absolute bottom-4 text-center text-pink-800/60 text-sm font-display z-50">
        <p>
          Made with ❤️ by{" "}
          <a
            href="https://github.com/zerfyt"
            className="hover:text-pink-600 underline decoration-pink-400/50 hover:decoration-pink-600 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            ZerfyT
          </a>
        </p>
        <p className="text-xs mt-1 opacity-75">
          Inspired by{" "}
          <a
            href="https://mewtru.com/valentine"
            className="hover:text-pink-600 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mewtru
          </a>
        </p>
      </div>
    </div>
  );
}

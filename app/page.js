"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

  const yesButtonSize = noCount * 10 + 16;

  const handleNoClick = () => {
    // Prevent movement after too many clicks

    // Prevent overlapping with the Yes button Randomly move the button when clicked
    const newX = (Math.random() - 0.5) * 300; // Random x between -150 and 150
    const newY = (Math.random() - 0.5) * 200; // Random y between -100 and 100
    setNoButtonPos({ x: newX, y: newY });
    setNoCount(noCount + 1);
  };

  const handleYesClick = async () => {
    setYesPressed(true);
    confetti({
      particleCount: 350,
      spread: 120,
      origin: { y: 0.6 },
      colors: ["#ff0000", "#ff69b4", "#ffffff"],
      zIndex: 9999,
      gravity: 0.6,
      shapes: ["square", "circle", "star"],
    });

    // Send the real-time email notification
    await fetch("/api/send", { method: "POST" });
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely sure?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of mind?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
      "Please say yes!",
      "I promise it'll be fun!",
      "Don't make me sad!",
      "Let's make memories together!",
      "You won't regret it!",
      "Be my Valentine!",
      "Say yes for a surprise!",
      "Your heart will thank you!",
      "Don't let this chance slip away!",
      "You + Me = ❤️",
      "I believe in us!",
      "Let's write our love story!",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-pink-100 font-sans">
      <main className="flex min-h-screen w-full flex-col items-center justify-center py-32 px-16">
        {yesPressed ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <img
              src="https://media.tenor.com/KGnViErYaD8AAAAi/abra%C3%A7ourso.gif"
              alt="Happy Bears"
              className="mx-auto mb-4"
            />
            <h1 className="text-4xl font-bold text-pink-600">
              Yay!!! See you on the 14th! ❤️
            </h1>
          </motion.div>
        ) : (
          <>
            <img
              src="https://media.tenor.com/ZhNxfL0GmoMAAAAi/mocha-bear-hearts.gif"
              alt="Cute Bear"
              className="h-50"
            />
            <h1 className="text-4xl text-center font-bold my-8 text-pink-600">
              Will you be my Valentine?
            </h1>
            <div className="flex items-center gap-4">
              <button
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-all"
                style={{ fontSize: `${yesButtonSize}px` }}
                onClick={handleYesClick}
              >
                Yes
              </button>
              <motion.button
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                onClick={handleNoClick}
                className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg"
              >
                {getNoButtonText()}
              </motion.button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

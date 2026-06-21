"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function useNoButton() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const escape = useCallback(() => {
    const margin = 60;
    const w = 320;
    const h = 200;
    const newX = Math.random() * (w - margin * 2) - (w / 2 - margin);
    const newY = Math.random() * (h - margin * 2) - (h / 2 - margin);
    setPos({ x: newX, y: newY });
  }, []);

  return { pos, escape };
}

const LOVE_RESPONSES = [
  "يييي كنت عارف على فكرة 😜! "
];

export default function DoYouLoveMe() {
  const [answered, setAnswered] = useState(false);
  const [showExtraMessage, setShowExtraMessage] = useState(false);
  const [response] = useState(
    () => LOVE_RESPONSES[Math.floor(Math.random() * LOVE_RESPONSES.length)]
  );
  const [noAttempts, setNoAttempts] = useState(0);
  const { pos, escape } = useNoButton();

  const handleNo = () => {
    setNoAttempts((n) => n + 1);
    escape();
  };

  useEffect(() => {
    if (answered) {
      setShowExtraMessage(false);

      const timer = setTimeout(() => {
        setShowExtraMessage(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [answered]);

  const yesSize = Math.min(1 + noAttempts * 0.15, 2.2);

  return (
      <div
        className="relative flex flex-col items-center justify-center min-h-85 w-full select-none rounded-4xl p-6 md:p-10 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(139,92,246,0.18), rgba(236,72,153,0.10))",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 8px 40px rgba(0,0,0,.25)",
        }}
      >
        {/* Glass overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02))",
          }}
        />

        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center gap-8 z-10 w-full"
            >
              {/* السؤال */}
              <motion.h2
                className="text-2xl md:text-4xl font-bold text-white text-center"
                style={{ fontFamily: "Georgia, serif", direction: "rtl" }}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                هل بتحبيني؟ 🌹
              </motion.h2>

              {/* الرسالة */}
              {noAttempts > 0 && (
                <motion.p
                  key={noAttempts}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm md:text-base font-bold text-center px-4 py-2 rounded-xl"
                  style={{
                    direction: "rtl",
                    background: "rgba(236,72,153,0.25)",
                    border: "1px solid rgba(236,72,153,0.5)",
                    color: "#fce7f3",
                  }}
                >
                  {noAttempts === 1 && "اضغطي التاني! 😏"}
                  {noAttempts === 2 && "لا مش هينفع! 😄"}
                  {noAttempts === 3 && "مش من قلبك ! 😂"}
                  {noAttempts >= 4 && "استسلمي وقولي أيوه! 🥹"}
                </motion.p>
              )}

              {/* الأزرار */}
              <div className="relative flex items-center justify-center gap-3 w-9/12 h-27.5">

                {/* زرار أيوه */}
                <motion.button
                  onClick={() => setAnswered(true)}
                  whileHover={{ scale: yesSize * 1.03 }}
                  whileTap={{ scale: yesSize * 0.97 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex-1 px-3 py-3 rounded-2xl font-bold text-white text-sm md:text-base cursor-pointer z-10"
                  style={{
                    background: "linear-gradient(135deg, #ec4899, #a855f7)",
                    boxShadow: "0 4px 24px rgba(236,72,153,0.4)",
                    border: "none",
                    fontFamily: "Georgia, serif",
                    whiteSpace: "nowrap",
                    transformOrigin: "center",
                  }}
                  dir="rtl"
                >
                  بحبك جداً 💖
                </motion.button>

                {/* زرار لا */}
                <motion.button
                  animate={{ x: pos.x, y: pos.y }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  onMouseEnter={handleNo}
                  onTouchStart={handleNo}
                  onClick={handleNo}
                  className="flex-1 px-3 py-3 rounded-2xl font-bold text-sm md:text-base cursor-pointer text-red-500"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "1px solid rgba(255,255,255,0.35)",
                    color: "#e2e8f0",
                    fontFamily: "Georgia, serif",
                    whiteSpace: "nowrap",
                  }}
                  dir="rtl"
                >
                 <p className="text-white"> لا 🙅‍♀️</p>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="response"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="flex flex-col items-center gap-6 text-center z-10"
            >
              <motion.div
                className="text-6xl md:text-7xl"
                animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                💝
              </motion.div>

              <div className="flex flex-col items-center gap-3">
                <h2
                  className="text-xl md:text-3xl font-bold text-center px-4 py-4 rounded-2xl"
                  style={{
                    fontFamily: "Georgia, serif",
                    direction: "rtl",
                    color: "#fdf2f8",
                    background: "rgba(236,72,153,0.2)",
                    border: "1px solid rgba(236,72,153,0.3)",
                  }}
                >
                  {response}
                </h2>

                {/* الرسالة اللي بعد 3 ثواني */}
                {showExtraMessage && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-white text-lg font-bold text-center"
                    style={{ fontFamily: "Georgia, serif" }}
                    dir="rtl"
                  >
                    بس وانا بمــوووت فيكي ❤️🔥
                  </motion.p>
                )}
              </div>

              <motion.button
                onClick={() => setAnswered(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="text-xs mt-4 hover:opacity-80 transition-opacity px-4 py-2 rounded-lg"
                style={{
                  color: "#fce7f3",
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                اسألها تاني ↩
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const COLORS = [
    "#c084fc",
    "#a855f7",
    "#9333ea",
    "#d946ef",
    "#ec4899",
    "#8b5cf6",
    "#7c3aed",
];

export default function HeartsBackground() {
    const [hearts, setHearts] = useState([]);

    useEffect(() => {
        const generated = Array.from({ length: 40 }, (_, i) => {
            const isEarly = i < 20;
            return {
                id: i,
                left: Math.random() * 100,
                size: 14 + Math.random() * 22,
                duration: 12 + Math.random() * 12,
                delay: isEarly ? 0 : Math.random() * 5,
                rotation: Math.random() * 360,
                floatOffset: (Math.random() - 0.5) * 60,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                startY: isEarly ? `${20 + Math.random() * 60}vh` : "-10vh",
            };
        });

        setHearts(generated);
    }, []);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-950/20 via-indigo-950/10 to-pink-950/20" />

            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute select-none"
                    style={{ left: `${heart.left}%` }}
                    initial={{
                        y: heart.startY,
                        opacity: heart.startY === "-10vh" ? 0 : 0.6,
                        rotate: heart.rotation,
                        scale: 0.5,
                    }}
                    animate={{
                        y: "120vh",
                        opacity: [0, 0.9, 0.9, 0],
                        scale: [0.5, 1.1, 1],
                        rotate: [heart.rotation, heart.rotation + 180, heart.rotation + 360],
                        x: [0, heart.floatOffset, 0],
                    }}
                    transition={{
                        duration: heart.duration,
                        delay: heart.delay,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    <svg
                        width={heart.size}
                        height={heart.size}
                        viewBox="0 0 24 24"
                        style={{ filter: `drop-shadow(0 0 6px ${heart.color}80)` }}
                        className="opacity-10"
                    >
                        <path
                            d="M12 21.593c-5.63-5.539-11-10.297-11-14.402C1 3.307 3.15 1 6 1c1.932 0 3.936.979 5.21 2.626C12.584 2.122 14.697 1 16.5 1 19.15 1 22 3.307 22 7.191c0 4.105-5.37 8.863-11 14.402z"
                            fill={heart.color}
                            stroke="none"
                        />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
}
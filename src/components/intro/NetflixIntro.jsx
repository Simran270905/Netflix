import { motion, useAnimationControls } from "framer-motion";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const NetflixIntro = () => {
  const controls = useAnimationControls();
  const audioRef = useRef(null);
  const navigate = useNavigate();
  const [started, setStarted] = useState(false);

  const handleClick = async () => {
    if (started) return; // prevent double trigger
    setStarted(true);

    /* 🔊 Play sound ONLY after user interaction */
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      try {
        await audioRef.current.play();
      } catch (err) {
        console.log("Autoplay blocked:", err);
      }
    }

    /* 🎬 Animation Timeline */
    await controls.start("logoIn");

    setTimeout(() => {
      controls.start("tudumPulse");
    }, 600);

    setTimeout(() => {
      controls.start("fadeOut");
    }, 2000);

    /* ➡️ Go to Who's Watching */
    setTimeout(() => {
      navigate("/select");
    }, 3000);
  };

  return (
    <motion.div
      className="fixed inset-0 bg-gradient-to-br from-black via-[#141414] to-[#E50914]/10
                 flex items-center justify-center z-50 overflow-hidden
                 cursor-pointer select-none"
      onClick={handleClick}
      initial={{ opacity: 1 }}
      animate={controls}
      variants={{
        logoIn: { opacity: 1 },
        fadeOut: { opacity: 0 },
      }}
    >
      {/* 🔊 AUDIO */}
      <audio
        ref={audioRef}
        src="/sounds/netflixsound.mp3"
        preload="auto"
      />

      {/* 🔴 Background Glow */}
      <motion.div
        className="absolute w-[28rem] h-[28rem] bg-[#E50914]/30 rounded-full blur-[150px]"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1.2, opacity: 0.5 }}
        transition={{ duration: 1 }}
      />

      {/* NETFLIX LOGO */}
      <motion.h1
        className="text-[#E50914] text-7xl md:text-9xl lg:text-[10rem]
                   font-black tracking-tight drop-shadow-2xl"
        initial={{ scale: 0.6, opacity: 0, rotateX: -90 }}
        animate={controls}
        variants={{
          logoIn: {
            scale: [0.6, 1.15, 1],
            opacity: 1,
            rotateX: 0,
          },
          tudumPulse: {
            scale: [1, 1.3, 0.95, 1.05, 1],
            rotate: [0, -2, 2, 0],
            filter: [
              "drop-shadow(0 0 20px #E50914)",
              "drop-shadow(0 0 80px #E50914)",
              "drop-shadow(0 0 20px #E50914)",
            ],
          },
          fadeOut: {
            opacity: 0,
            scale: 0.8,
          },
        }}
        transition={{
          logoIn: { duration: 1.2, ease: "easeOut" },
          tudumPulse: { duration: 0.6, ease: "easeInOut" },
          fadeOut: { duration: 0.8 },
        }}
      >
        HARSHADA
      </motion.h1>

      {/* CLICK PROMPT */}
      {!started && (
        <motion.div
          className="absolute bottom-20 text-white/70 text-sm tracking-widest font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          CLICK TO ENTER
        </motion.div>
      )}
    </motion.div>
  );
};

export default NetflixIntro;

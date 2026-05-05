import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { ArrowRight, Play, MousePointer2, MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const shouldReduceMotion = useReducedMotion();

  const rotateX = useTransform(springY, [-300, 300], shouldReduceMotion ? [0, 0] : [8, -8]);
  const rotateY = useTransform(springX, [-300, 300], shouldReduceMotion ? [0, 0] : [-8, 8]);

  const bgX = useTransform(springX, [-300, 300], shouldReduceMotion ? [0, 0] : [-30, 30]);
  const bgY = useTransform(springY, [-300, 300], shouldReduceMotion ? [0, 0] : [-20, 20]);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 px-4"
    >
      {/* Parallax floating blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none"
        style={{ x: bgX, y: bgY }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl pointer-events-none"
        style={{ x: useTransform(springX, [-300, 300], [20, -20]), y: useTransform(springY, [-300, 300], [10, -10]) }}
      />

      {/* Animated floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              background: i % 3 === 0 ? "#a855f7" : i % 3 === 1 ? "#ec4899" : "#6366f1",
              opacity: Math.random() * 0.5 + 0.1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -(Math.random() * 60 + 30), 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: Math.random() * 6 + 6,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating 3D shapes — hidden on mobile */}
      <motion.div
        className="hidden md:block absolute top-20 left-10 w-28 h-28 bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded-3xl pointer-events-none"
        style={{ rotateX, rotateY }}
        animate={{ y: [-10, 10, -10], rotateZ: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="hidden md:block absolute bottom-32 right-12 w-36 h-36 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full pointer-events-none"
        style={{ rotateX, rotateY }}
        animate={{ y: [10, -10, 10], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="hidden md:block absolute top-1/2 right-20 w-16 h-16 border-2 border-purple-400/30 rotate-45 pointer-events-none"
        animate={{ rotateZ: [45, 90, 45], y: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main content with 3D tilt */}
      <motion.div
        className="relative z-10 w-full max-w-5xl mx-auto text-center"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-gray-300 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, borderColor: "rgba(168,85,247,0.5)" }}
          >
            <motion.span
              className="w-2 h-2 bg-green-400 rounded-full"
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            Now Accepting New Clients — Andhra Pradesh & Beyond
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Reel<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Rise</span>
            <br />
            <span className="text-2xl sm:text-4xl md:text-6xl font-light text-gray-300">Media</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Elevate Your Brand with Creative Excellence
          </motion.p>

          <motion.p
            className="text-sm sm:text-base md:text-lg text-gray-400 mb-10 max-w-3xl mx-auto px-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
          >
            From stunning video content to strategic digital marketing, we transform your vision into captivating reels that rise above the noise.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.button
              id="hero-cta"
              onClick={scrollToContact}
              className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full flex items-center justify-center gap-2 shadow-lg shadow-purple-500/50 font-medium"
              whileHover={{ scale: 1.07, boxShadow: "0 20px 50px rgba(168, 85, 247, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started <ArrowRight size={18} aria-hidden="true" />
            </motion.button>

            <motion.a
              href="https://www.instagram.com/reel_risemedia?utm_source=qr&igsh=MTExOTI4d3d3cmg3OQ%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch our showreel on Instagram"
              className="w-full sm:w-auto px-6 py-3.5 bg-white/10 backdrop-blur-sm text-white rounded-full flex items-center justify-center gap-2 border border-white/20 hover:bg-white/15 transition-colors font-medium"
              whileHover={{ scale: 1.07, borderColor: "rgba(168,85,247,0.6)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Play size={18} aria-hidden="true" /> Watch Showreel
            </motion.a>

            <motion.a
              href="https://wa.me/918977977814?text=Hi%20ReelRise%20Media!%20I%27d%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="w-full sm:w-auto px-6 py-3.5 bg-green-600/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center gap-2 border border-green-500/30 hover:bg-green-600/30 transition-colors font-medium"
              whileHover={{ scale: 1.07, borderColor: "rgba(34,197,94,0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp Us
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest flex items-center gap-1">
          <MousePointer2 size={12} /> Scroll
        </span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-purple-400 rounded-full"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

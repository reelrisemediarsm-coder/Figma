import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Projects Completed", icon: "🎬" },
  { value: 250, suffix: "+", label: "Happy Clients", icon: "🤝" },
  { value: 1, suffix: "M+", label: "Video Views Generated", icon: "👁️" },
  { value: 98, suffix: "%", label: "Client Satisfaction", icon: "⭐" },
];

function AnimatedNumber({ value, suffix, triggered }: { value: number; suffix: string; triggered: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, triggered]);

  return <span>{count}{suffix}</span>;
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stats" className="py-24 bg-slate-800 relative overflow-hidden">
      {/* Rotating geometric shapes */}
      <motion.div
        className="absolute top-10 right-20 w-40 h-40 border-4 border-purple-500/15 pointer-events-none"
        animate={{ rotateZ: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ transformStyle: "preserve-3d" }}
      />
      <motion.div
        className="absolute bottom-10 left-20 w-32 h-32 border-4 border-pink-500/15 rounded-full pointer-events-none"
        animate={{ rotateX: [0, 360], scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        style={{ transformStyle: "preserve-3d" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Results That <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Speak</span>
          </h2>
          <p className="text-gray-400">Numbers that prove our impact</p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ scale: 1.08, rotateY: 8 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-white/10 rounded-2xl p-5 md:p-8 relative overflow-hidden group cursor-default"
                whileHover={{ boxShadow: "0 20px 40px rgba(168,85,247,0.25)" }}
              >
                {/* Shimmer on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 60%)",
                  }}
                />
                <div className="text-3xl mb-3">{stat.icon}</div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} triggered={isInView} />
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>

                {/* Animated bottom bar */}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.4 + index * 0.1, ease: "easeOut" }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

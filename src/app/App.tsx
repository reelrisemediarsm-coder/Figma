import { useEffect, useState, lazy, Suspense } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";

// Lazy-load below-the-fold sections for better LCP / INP
const Stats        = lazy(() => import("./components/Stats").then((m) => ({ default: m.Stats })));
const Portfolio    = lazy(() => import("./components/Portfolio").then((m) => ({ default: m.Portfolio })));
const Testimonials = lazy(() => import("./components/Testimonials").then((m) => ({ default: m.Testimonials })));
const FAQ          = lazy(() => import("./components/FAQ").then((m) => ({ default: m.FAQ })));
const Contact      = lazy(() => import("./components/Contact").then((m) => ({ default: m.Contact })));
const Footer       = lazy(() => import("./components/Footer").then((m) => ({ default: m.Footer })));

/** Floating WhatsApp CTA — visible globally */
function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-6 right-6 z-[9998] flex flex-col items-end gap-2"
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ type: "spring", bounce: 0.4 }}
        >
          <AnimatePresence>
            {tooltip && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="bg-slate-800 text-white text-sm px-4 py-2 rounded-xl border border-white/10 whitespace-nowrap shadow-xl"
              >
                💬 Chat with us on WhatsApp!
              </motion.div>
            )}
          </AnimatePresence>
          <motion.a
            href="https://wa.me/918977977814?text=Hi%20ReelRise%20Media!%20I%27d%20like%20to%20know%20more%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with ReelRise Media on WhatsApp"
            onMouseEnter={() => setTooltip(true)}
            onMouseLeave={() => setTooltip(false)}
            className="relative w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/40 cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {/* Pulse ring */}
            <motion.span
              className="absolute inset-0 rounded-full bg-green-500"
              animate={{ scale: [1, 1.5, 1.5], opacity: [0.4, 0, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              aria-hidden="true"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              width="26"
              height="26"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.52 5.847L0 24l6.335-1.499A11.933 11.933 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.819 9.819 0 0 1-5.013-1.375l-.36-.214-3.76.89.936-3.653-.235-.374A9.818 9.818 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/>
            </svg>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Minimal skeleton shown while lazy sections load */
function SectionSkeleton() {
  return (
    <div className="py-24 flex items-center justify-center">
      <motion.div
        className="w-12 h-12 rounded-full border-2 border-purple-500/40 border-t-purple-500"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 30 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 30 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => { cursorX.set(e.clientX); cursorY.set(e.clientY); };
    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      setHovered(!!(el.closest("a, button, [role='button']")));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Outer glow ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-purple-500/60"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: hovered ? 48 : 32,
          height: hovered ? 48 : 32,
          backgroundColor: hovered ? "rgba(168,85,247,0.12)" : "transparent",
          transition: "width 0.2s, height 0.2s, background-color 0.2s",
        }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-purple-400"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          width: hovered ? 6 : 8,
          height: hovered ? 6 : 8,
          transition: "width 0.15s, height 0.15s",
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <div className="size-full overflow-y-auto bg-slate-900 cursor-none">
      <CustomCursor />
      <FloatingWhatsApp />
      <Navbar />
      <main>
        {/* Above-the-fold: eagerly loaded for best LCP */}
        <Hero />
        <section id="about"><About /></section>
        <section id="services"><Services /></section>

        {/* Below-the-fold: lazy loaded */}
        <Suspense fallback={<SectionSkeleton />}>
          <section id="stats"><Stats /></section>
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <Portfolio />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <FAQ />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How much does video editing cost in India?",
    answer:
      "Our video editing packages start from ₹2,999 for short-form reels and scale based on complexity, duration, and turnaround time. We offer transparent pricing with no hidden fees. Contact us for a custom quote tailored to your project.",
  },
  {
    question: "Which areas in Andhra Pradesh do you serve?",
    answer:
      "We are based in Kurnool, Andhra Pradesh, and serve clients across all major cities including Vijayawada, Tirupati, Guntur, Nellore, and Visakhapatnam. We also work with clients across India remotely.",
  },
  {
    question: "What types of Instagram Reels do you create?",
    answer:
      "We create product showcase reels, brand story videos, promotional campaigns, behind-the-scenes content, trending audio reels, and educational reels. All content is optimised for maximum engagement and reach on Instagram.",
  },
  {
    question: "How long does it take to deliver a completed video?",
    answer:
      "Standard delivery is 3–5 business days. We also offer express delivery within 24–48 hours for urgent projects. Project timelines are agreed upon at the start and clearly communicated throughout.",
  },
  {
    question: "Do you manage social media accounts on an ongoing basis?",
    answer:
      "Yes! We offer monthly social media management packages that include content planning, reel production, posting, caption writing, hashtag strategy, and monthly performance reports.",
  },
  {
    question: "How do I get started with ReelRise Media?",
    answer:
      "Simply fill out our contact form, drop us an email at reelrisemedia.rsm@gmail.com, or send us a WhatsApp message at +91 8977977814. We'll schedule a free 30-minute consultation to understand your brand and goals.",
  },
];

// Inject FAQ JSON-LD into <head> once on mount
function FAQSchema() {
  useEffect(() => {
    const existing = document.getElementById("faq-schema");
    if (existing) return;
    const script = document.createElement("script");
    script.id = "faq-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    });
    document.head.appendChild(script);
    return () => {
      document.getElementById("faq-schema")?.remove();
    };
  }, []);
  return null;
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="py-24 bg-slate-900 relative overflow-hidden"
    >
      <FAQSchema />

      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-1.5 bg-purple-500/15 border border-purple-500/30 rounded-full text-purple-400 text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Got Questions?
          </motion.span>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Frequently{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Asked
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about working with ReelRise Media.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className={`bg-white/5 backdrop-blur-sm border rounded-2xl overflow-hidden transition-colors duration-300 ${
                openIndex === i
                  ? "border-purple-500/50"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              {/* Question button */}
              <button
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
                className="w-full flex items-center justify-between px-7 py-6 text-left gap-4 group"
              >
                <span className="text-white font-medium text-lg leading-snug group-hover:text-purple-300 transition-colors">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-purple-400 flex-shrink-0"
                  aria-hidden="true"
                >
                  <ChevronDown size={22} />
                </motion.span>
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-7 pb-6 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-gray-400 mb-6">
            Still have questions? We're happy to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="mailto:reelrisemedia.rsm@gmail.com"
              className="px-7 py-3.5 bg-white/5 border border-white/20 text-white rounded-full font-medium hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ✉ Email Us
            </motion.a>
            <motion.a
              href="https://wa.me/918977977814?text=Hi%20ReelRise%20Media!%20I%20have%20a%20question%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-medium shadow-lg shadow-green-500/20"
              whileHover={{ scale: 1.05, boxShadow: "0 16px 32px rgba(34,197,94,0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              💬 WhatsApp Us
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

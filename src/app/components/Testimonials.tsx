import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ravi Kumar",
    role: "Owner, Spice & Stone Restaurant",
    location: "Kurnool, Andhra Pradesh",
    rating: 5,
    text: "ReelRise Media transformed our restaurant's social media presence. Our Instagram reels now get thousands of views and we've seen a 40% increase in walk-in customers. Absolutely outstanding work!",
    initial: "R",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "Priya Sharma",
    role: "Founder, Bloom Boutique",
    location: "Vijayawada, Andhra Pradesh",
    rating: 5,
    text: "The team at ReelRise understood our brand vision from day one. They created stunning reels that captured our boutique's essence perfectly. Our follower count tripled within two months!",
    initial: "P",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    name: "Suresh Reddy",
    role: "Director, SkyBuild Constructions",
    location: "Tirupati, Andhra Pradesh",
    rating: 5,
    text: "Professional, creative, and results-driven. ReelRise Media's digital marketing strategy helped us generate quality leads online. Best investment we've made for our business growth in Andhra Pradesh.",
    initial: "S",
    gradient: "from-pink-500 to-orange-500",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-label="Client Testimonials"
      className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden"
    >
      {/* Background orbs */}
      <motion.div
        className="absolute top-1/4 left-0 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-0 w-72 h-72 bg-pink-600/15 rounded-full blur-3xl pointer-events-none"
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 relative z-10">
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
            ★ Client Stories
          </motion.span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Clients Say
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Real results from real businesses across Andhra Pradesh and beyond.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col gap-5 hover:border-purple-500/30 transition-colors"
              itemScope
              itemType="https://schema.org/Review"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-8 text-purple-500/20">
                <Quote size={48} />
              </div>

              {/* Stars */}
              <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star
                    key={s}
                    size={16}
                    className="text-yellow-400 fill-yellow-400"
                    aria-hidden="true"
                  />
                ))}
                <meta itemProp="ratingValue" content={String(t.rating)} />
                <meta itemProp="bestRating" content="5" />
              </div>

              {/* Review text */}
              <p
                className="text-gray-300 leading-relaxed text-[15px] flex-1"
                itemProp="reviewBody"
              >
                "{t.text}"
              </p>

              {/* Author */}
              <div
                className="flex items-center gap-4"
                itemProp="author"
                itemScope
                itemType="https://schema.org/Person"
              >
                <motion.div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}
                  whileHover={{ scale: 1.1 }}
                  aria-hidden="true"
                >
                  {t.initial}
                </motion.div>
                <div>
                  <div className="text-white font-semibold" itemProp="name">
                    {t.name}
                  </div>
                  <div className="text-gray-400 text-sm">{t.role}</div>
                  <div className="text-purple-400 text-xs">{t.location}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="text-gray-400 mb-6 text-lg">
            Join 50+ happy businesses across Andhra Pradesh
          </p>
          <motion.button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium shadow-lg shadow-purple-500/30"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(168,85,247,0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Success Story →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

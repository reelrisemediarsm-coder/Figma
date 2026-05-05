import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink, ZoomIn } from "lucide-react";

const categories = ["All", "Brand Promotion", "Video Editing", "Digital Marketing", "Content Creation"];

const projects = [
  {
    title: "Social Media Campaign",
    category: "Brand Promotion",
    image: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzb2NpYWwlMjBtZWRpYSUyMG1hcmtldGluZyUyMHRlYW0lMjBjcmVhdGl2ZXxlbnwxfHx8fDE3Nzc2MTUzNDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "A multi-platform brand campaign that drove 300% engagement growth.",
  },
  {
    title: "Professional Video Production",
    category: "Video Editing",
    image: "https://images.unsplash.com/photo-1652172100914-c5b691730756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBwcm9kdWN0aW9uJTIwc3R1ZGlvfGVufDF8fHx8MTc3NzYxNTM0M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Cinematic production for a regional brand launch.",
  },
  {
    title: "Marketing Strategy",
    category: "Digital Marketing",
    image: "https://images.unsplash.com/photo-1676276375773-add2cbdd1cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzb2NpYWwlMjBtZWRpYSUyMG1hcmtldGluZyUyMHRlYW0lMjBjcmVhdGl2ZXxlbnwxfHx8fDE3Nzc2MTUzNDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "End-to-end digital strategy with measurable ROI.",
  },
  {
    title: "Studio Production",
    category: "Content Creation",
    image: "https://images.unsplash.com/photo-1767126600705-b40408eabd3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx2aWRlbyUyMGVkaXRpbmclMjBwcm9kdWN0aW9uJTIwc3R1ZGlvfGVufDF8fHx8MTc3NzYxNTM0M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Professional in-studio short-form content production.",
  },
];

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Animated background dots */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
        style={{
          backgroundImage: "radial-gradient(circle, #8b5cf6 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Work</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Discover projects that showcase our creative excellence
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex overflow-x-auto pb-2 md:flex-wrap md:overflow-visible justify-start md:justify-center gap-3 mb-12 px-1 scrollbar-hide"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              id={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setActiveFilter(cat)}
              className="relative px-5 py-2 rounded-full text-sm font-medium transition-colors"
              style={{
                color: activeFilter === cat ? "#fff" : "rgba(156,163,175,1)",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeFilter === cat && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-600"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
                />
              )}
              {activeFilter !== cat && (
                <span className="absolute inset-0 rounded-full bg-white/5 border border-white/10" />
              )}
              <span className="relative z-10">{cat}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setLightboxIndex(projects.indexOf(project))}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="relative h-56 sm:h-72 md:h-80 overflow-hidden"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                >
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                </motion.div>

                {/* Hover overlay */}
                <motion.div
                  className="absolute inset-0 bg-purple-600/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <motion.div
                    className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    whileHover={{ scale: 1.15, backgroundColor: "rgba(168,85,247,0.4)" }}
                  >
                    <ZoomIn size={24} className="text-white" />
                  </motion.div>
                </motion.div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <span className="text-purple-400 text-sm font-semibold mb-1">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <motion.p
                    className="text-gray-300 text-sm max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300"
                  >
                    {project.description}
                  </motion.p>
                  <motion.div
                    className="mt-3 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
                  />
                </div>

                <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-500/50 rounded-2xl transition-colors duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full mx-4 bg-slate-900 rounded-2xl overflow-hidden border border-white/10"
              initial={{ scale: 0.8, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 40 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={projects[lightboxIndex].image}
                alt={projects[lightboxIndex].title}
                className="w-full max-h-[60vh] object-cover"
              />
              <div className="p-4 md:p-6 flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <span className="text-purple-400 text-sm font-semibold">{projects[lightboxIndex].category}</span>
                  <h3 className="text-xl md:text-2xl font-bold text-white mt-1">{projects[lightboxIndex].title}</h3>
                  <p className="text-gray-400 mt-2 text-sm md:text-base">{projects[lightboxIndex].description}</p>
                </div>
                <div className="flex gap-3 flex-shrink-0 w-full sm:w-auto">
                  <motion.button
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={16} /> View Project
                  </motion.button>
                  <motion.button
                    onClick={() => setLightboxIndex(null)}
                    className="px-4 py-2 bg-white/10 text-white rounded-lg text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Close
                  </motion.button>
                </div>
              </div>
              {/* Navigation */}
              <div className="absolute top-1/2 -translate-y-1/2 left-4">
                <motion.button
                  className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white border border-white/20"
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + projects.length) % projects.length); }}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(168,85,247,0.4)" }}
                >
                  ‹
                </motion.button>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 right-4">
                <motion.button
                  className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white border border-white/20"
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % projects.length); }}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(168,85,247,0.4)" }}
                >
                  ›
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

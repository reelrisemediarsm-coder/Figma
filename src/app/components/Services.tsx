import { motion } from "motion/react";
import { Video, Megaphone, PenTool, TrendingUp, Share2 } from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: Video,
    title: "Video Editing",
    description: "Professional video editing that brings your stories to life with cinematic quality and precision",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Megaphone,
    title: "Brand Promotion",
    description: "Strategic campaigns that amplify your brand voice and create lasting impressions",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    icon: PenTool,
    title: "Content Creation",
    description: "Engaging content that resonates with your audience and drives meaningful connections",
    gradient: "from-pink-500 to-orange-500",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Data-driven strategies that boost your online presence and maximize ROI",
    gradient: "from-green-500 to-blue-500",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    description: "Comprehensive social media solutions that grow your community and engagement",
    gradient: "from-orange-500 to-red-500",
  },
];

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Services</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive solutions to elevate your brand in the digital world
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <motion.div
                className="relative h-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden"
                animate={{
                  rotateY: hoveredIndex === index ? 5 : 0,
                  rotateX: hoveredIndex === index ? 5 : 0,
                  scale: hoveredIndex === index ? 1.05 : 1,
                }}
                transition={{ duration: 0.3 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} transition-opacity duration-300`}
                  style={{ opacity: hoveredIndex === index ? 0.1 : 0 }}
                />

                {/* Icon */}
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}
                  animate={{
                    rotateZ: hoveredIndex === index ? 360 : 0,
                    scale: hoveredIndex === index ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon className="text-white" size={32} />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>

                {/* Floating particles */}
                {hoveredIndex === index && (
                  <>
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className={`absolute w-1 h-1 bg-gradient-to-br ${service.gradient} rounded-full`}
                        initial={{
                          x: Math.random() * 100,
                          y: Math.random() * 100,
                          opacity: 0,
                        }}
                        animate={{
                          y: -100,
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2,
                          delay: i * 0.1,
                          repeat: Infinity,
                        }}
                      />
                    ))}
                  </>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { Sparkles, Target, Users, Rocket } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Creative Excellence",
    description: "We don't just make content; we craft experiences.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Target,
    title: "Strategic Approach",
    description: "Every frame and every post is backed by data and brand strategy.",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    icon: Users,
    title: "Client-Centric Focus",
    description: "Your vision is our blueprint. We work closely with you to ensure our output aligns perfectly with your goals.",
    gradient: "from-pink-500 to-orange-500",
  },
];

export function About() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">ReelRise Media</span>
          </h2>
          <p className="text-xl md:text-2xl lg:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-400 mb-4">
            Visuals That Speak Loud. Impact That Lasts.
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          className="max-w-4xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              At ReelRise Media, we believe that in a world of endless scrolling, your brand deserves to stand out. Based in Andhra Pradesh, India, we are a premier Creative & Digital Marketing Studio dedicated to helping brands elevate their presence through high-quality visual storytelling and strategic digital solutions.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              ReelRise Media is a collective of creators, strategists, and digital experts. We blend the art of cinematic video production with the science of modern marketing. Whether it's a high-octane promotional reel or a comprehensive social media strategy, our mission is simple: to create a lasting impact for our clients.
            </p>
          </div>
        </motion.div>

        {/* Core Expertise */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8 text-center">
            Our Core Expertise
          </h3>
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-purple-600/10 to-pink-600/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-12">
            <p className="text-gray-300 mb-8">
              We offer a full suite of services designed to take your brand from concept to conversion:
            </p>
            <ul className="space-y-4">
              {[
                {
                  title: "Video Production & Editing",
                  desc: "Professional cinematic content that captures your brand's essence.",
                },
                {
                  title: "Digital Marketing",
                  desc: "Strategic campaigns that drive engagement and measurable growth.",
                },
                {
                  title: "Social Media Management",
                  desc: "Building and nurturing your community across all digital platforms.",
                },
                {
                  title: "Ads & Branding",
                  desc: "Creating a cohesive identity and high-performing ad creatives that deliver ROI.",
                },
                {
                  title: "Content Creation",
                  desc: "Fresh, relevant, and high-quality content tailored for today's fast-paced digital landscape.",
                },
              ].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-600 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <span className="text-white font-semibold">{item.title}:</span>{" "}
                    <span className="text-gray-400">{item.desc}</span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-12 text-center">
            Why Choose Us?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full">
                  <motion.div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}
                    whileHover={{ rotateZ: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <feature.icon className="text-white" size={28} />
                  </motion.div>
                  <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-white/20 rounded-2xl p-6 md:p-12">
            <Rocket className="w-12 h-12 md:w-16 md:h-16 text-purple-400 mx-auto mb-6" />
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
              Let's Create Impact Together
            </h3>
            <p className="text-base md:text-xl text-gray-300 mb-8">
              Ready to rise above the noise? Let's collaborate to build a brand that resonates.
            </p>
            <motion.a
              href="#contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-lg shadow-purple-500/50"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Connect With Us
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

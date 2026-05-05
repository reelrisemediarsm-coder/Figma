import { motion } from "motion/react";
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 py-12 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand — full width on mobile */}
          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4">
              Reel<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Rise</span>
            </h3>
            <p className="text-gray-400">
              Elevating brands through creative excellence and strategic digital solutions.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-purple-400 transition-colors">Video Editing</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Brand Promotion</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Content Creation</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Digital Marketing</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-purple-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Portfolio</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex flex-wrap gap-3">
              {[
                { Icon: Facebook,  href: "#",  label: "Follow ReelRise Media on Facebook" },
                { Icon: Instagram, href: "https://www.instagram.com/reel_risemedia?utm_source=qr&igsh=MTExOTI4d3d3cmg3OQ%3D%3D", label: "Follow ReelRise Media on Instagram" },
                { Icon: Twitter,   href: "#",  label: "Follow ReelRise Media on Twitter / X" },
                { Icon: Linkedin,  href: "#",  label: "Connect with ReelRise Media on LinkedIn" },
                { Icon: Youtube,   href: "#",  label: "Subscribe to ReelRise Media on YouTube" },
              ].map(({ Icon, href, label }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  aria-label={label}
                  target={href !== "#" ? "_blank" : undefined}
                  rel={href !== "#" ? "noopener noreferrer" : undefined}
                  className="w-10 h-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple-600/20 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400">
          <p>&copy; 2026 ReelRise Media. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

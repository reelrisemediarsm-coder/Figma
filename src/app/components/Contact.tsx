import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [state, setState] = useState<FormState>("idle");

  const validate = () => {
    const errs: Partial<typeof form> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email address";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setState("loading");
    // Simulate async send (replace with real endpoint)
    await new Promise((r) => setTimeout(r, 1800));
    setState("success");
    setForm({ name: "", email: "", service: "", message: "" });
  };

  const inputClass = (field: keyof typeof form) =>
    `w-full px-6 py-4 bg-white/5 backdrop-blur-sm border rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-200 ${
      errors[field]
        ? "border-red-500/70 focus:border-red-400"
        : "border-white/10 focus:border-purple-500 focus:bg-white/8"
    }`;

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-purple-600/25 rounded-full blur-3xl pointer-events-none"
        animate={{ x: [0, 80, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-pink-600/25 rounded-full blur-3xl pointer-events-none"
        animate={{ x: [0, -80, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Let's Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Together</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to elevate your brand? Get in touch with us today
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">Get in Touch</h3>
              <p className="text-gray-400">
                Whether you're looking to launch a new campaign, create stunning video content, or build your social media presence, we're here to help bring your vision to life.
              </p>
            </div>

            {[
              { Icon: Mail, label: "Email", value: "reelrisemedia.rsm@gmail.com", gradient: "from-purple-500 to-pink-500", href: "mailto:reelrisemedia.rsm@gmail.com" },
              { Icon: Phone, label: "Phone", value: "+91 8977977814", gradient: "from-blue-500 to-purple-500", href: "tel:+918977977814" },
              { Icon: MapPin, label: "Location", value: "Kurnool, Andhra Pradesh", gradient: "from-pink-500 to-orange-500", href: "#" },
            ].map(({ Icon, label, value, gradient, href }) => (
              <motion.a
                key={label}
                href={href}
                className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/8 transition-colors cursor-pointer"
                whileHover={{ scale: 1.02, borderColor: "rgba(168,85,247,0.4)" }}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Icon className="text-white" size={22} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">{label}</div>
                  <div className="text-white font-medium">{value}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {state === "success" ? (
              <motion.div
                className="h-full flex flex-col items-center justify-center text-center p-12 bg-white/5 border border-white/10 rounded-2xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", bounce: 0.4 }}
              >
                <motion.div
                  animate={{ scale: [0, 1.3, 1] }}
                  transition={{ duration: 0.6 }}
                >
                  <CheckCircle size={64} className="text-green-400 mb-6" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-400 mb-8">We'll get back to you within 24 hours.</p>
                <motion.button
                  onClick={() => setState("idle")}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send Another
                </motion.button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-gray-400 mb-2">
                    Your Name <span aria-hidden="true" className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="e.g. Ravi Kumar"
                    value={form.name}
                    onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={inputClass("name")}
                  />
                  {errors.name && (
                    <motion.p
                      id="contact-name-error"
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-sm text-red-400 flex items-center gap-1"
                    >
                      <AlertCircle size={14} aria-hidden="true" /> {errors.name}
                    </motion.p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-gray-400 mb-2">
                    Email Address <span aria-hidden="true" className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="e.g. ravi@example.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={inputClass("email")}
                  />
                  {errors.email && (
                    <motion.p
                      id="contact-email-error"
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-sm text-red-400 flex items-center gap-1"
                    >
                      <AlertCircle size={14} aria-hidden="true" /> {errors.email}
                    </motion.p>
                  )}
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="contact-service" className="block text-sm font-medium text-gray-400 mb-2">
                    Service (optional)
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-all duration-200 appearance-none"
                  >
                    <option value="" className="bg-slate-800">Select Service (optional)</option>
                    <option value="video" className="bg-slate-800">Video Editing</option>
                    <option value="brand" className="bg-slate-800">Brand Promotion</option>
                    <option value="content" className="bg-slate-800">Content Creation</option>
                    <option value="marketing" className="bg-slate-800">Digital Marketing</option>
                    <option value="social" className="bg-slate-800">Social Media Management</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-gray-400 mb-2">
                    Message <span aria-hidden="true" className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your project…"
                    value={form.message}
                    onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={`${inputClass("message")} resize-none`}
                  />
                  {errors.message && (
                    <motion.p
                      id="contact-message-error"
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-sm text-red-400 flex items-center gap-1"
                    >
                      <AlertCircle size={14} aria-hidden="true" /> {errors.message}
                    </motion.p>
                  )}
                </div>

                {state === "error" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-center gap-2"
                  >
                    <AlertCircle size={16} /> Something went wrong. Please try again.
                  </motion.div>
                )}

                <motion.button
                  id="contact-submit"
                  type="submit"
                  disabled={state === "loading"}
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-500/40 font-medium disabled:opacity-70"
                  whileHover={state !== "loading" ? { scale: 1.02, boxShadow: "0 20px 40px rgba(168,85,247,0.4)" } : {}}
                  whileTap={state !== "loading" ? { scale: 0.98 } : {}}
                >
                  {state === "loading" ? (
                    <>
                      <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                        <Loader size={20} />
                      </motion.span>
                      Sending…
                    </>
                  ) : (
                    <>Send Message <Send size={20} /></>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

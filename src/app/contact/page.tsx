"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value:
      "Anurag University Road, Venkatapur Rd, Pocharam, Jodimetla, Hyderabad, Telangana 500088",
    gradient: "from-red-500 to-pink-500",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7675056600",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Morning – 12:00 AM (Open all 7 days)",
    gradient: "from-green-500 to-emerald-500",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Invalid email format";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-transparent dark:from-dark-card dark:via-dark dark:to-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6"
            >
              <span>📞</span> Get in Touch
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-4xl md:text-5xl font-extrabold leading-tight"
            >
              Contact{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Us
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-gray-600 dark:text-gray-400 text-lg mt-4"
            >
              Have a question, feedback, or want to place a bulk order? We&apos;d
              love to hear from you!
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {contactInfo.map((c, i) => (
              <motion.div
                key={c.label}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-100 dark:border-gray-800"
              >
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center mb-3`}
                >
                  <c.icon size={22} className="text-white" />
                </div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                  {c.label}
                </p>
                <p className="text-sm font-medium leading-relaxed">{c.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16 bg-gray-50 dark:bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-dark-card rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800"
            >
              <h2 className="text-2xl font-extrabold mb-6">Send a Message</h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle size={64} className="text-green-500 mb-4" />
                  <h3 className="text-xl font-bold mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-6">
                    Thank you for reaching out. We&apos;ll get back to you soon!
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2 bg-primary text-white font-bold rounded-full hover:bg-primary-dark transition-colors"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-surface border ${
                        errors.name
                          ? "border-red-400"
                          : "border-gray-200 dark:border-gray-700"
                      } focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm`}
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-surface border ${
                        errors.email
                          ? "border-red-400"
                          : "border-gray-200 dark:border-gray-700"
                      } focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm`}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-surface border ${
                        errors.message
                          ? "border-red-400"
                          : "border-gray-200 dark:border-gray-700"
                      } focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm resize-none`}
                      placeholder="Write your message here..."
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-primary/20"
                  >
                    <Send size={18} /> Send Message
                  </button>
                </form>
              )}

              {/* WhatsApp CTA */}
              <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
                <p className="text-sm text-gray-400 mb-3">Or reach us directly</p>
                <a
                  href="https://wa.me/917675056600"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full transition-colors text-sm"
                >
                  <MessageCircle size={18} fill="white" /> Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 h-full min-h-[400px]"
            >
              <iframe
                src="https://maps.google.com/maps?q=Moksha+Bakers+%26+Fast+food+Pocharam+Hyderabad&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 500 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Moksha Bakers & Fast Food Location"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

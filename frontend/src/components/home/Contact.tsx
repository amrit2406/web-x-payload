"use client";
import React, { useState, ChangeEvent, FormEvent } from "react"; // Added useState
import { motion } from "framer-motion";
import { FiArrowRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaLinkedinIn, FaWhatsapp, FaFacebook } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";

const Contact = () => {
  // --- Logic from your old website ---
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "", // Added phone to match your UI
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("https://api.vvspltech.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
        }),
      });

      const data = await res.json();

      if (data.ok) {
        setStatus("Message sent successfully ✅");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("Failed to send message ❌");
      }
    } catch (error) {
      setStatus("Server error ❌");
    }

    setLoading(false);
  };

  return (
    <section className="py-24 bg-[#FCFCFD] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* --- Left Column --- */}
          <div className="flex flex-col h-full justify-between py-2">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="w-10 h-[1px] bg-[#FF7E00]" />
                <span className="text-[#FF7E00] font-bold uppercase tracking-[0.3em] text-[10px]">
                  Contact Us
                </span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-[1.1] mb-4">
                Let's build <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7E00] via-orange-500 to-[#e67300] italic">
                  future
                </span>{" "}
                together.
              </h2>

              <p className="text-base sm:text-lg text-slate-800 max-w-md leading-relaxed mb-4">
                Whether you have a fully-baked brief or just the spark of an
                idea, our engineering team is ready to help you architect the
                next step.
              </p>
            </div>

            <div className="space-y-8 pt-6">
              <a
                href="tel:+917894689818"
                className="flex items-start gap-4 group"
              >
                <FiPhone
                  className="text-[#054EB7] mt-1 group-hover:text-[#FF7E00] transition"
                  size={20}
                />
                <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight group-hover:text-[#FF7E00] transition">
                  +91 78946 89818
                </h4>
              </a>

              <a
                href="mailto:info@vvspltech.com"
                className="flex items-start gap-4 group"
              >
                <FiMail
                  className="text-[#054EB7] mt-1 group-hover:text-[#FF7E00] transition"
                  size={20}
                />
                <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight group-hover:text-[#FF7E00] transition">
                  info@vvspltech.com
                </h4>
              </a>

              <a href="#" className="flex items-start gap-4 group">
                <FiMapPin
                  className="text-[#054EB7] mt-1 group-hover:text-[#FF7E00] transition"
                  size={20}
                />
                <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight group-hover:text-[#FF7E00] transition leading-snug">
                  Block-309/310, ODYSSA Business Center, <br />
                  Rasulgarh, Bhubaneswar, 751010
                </h4>
              </a>

              <div className="sm:col-span-2">
                <h4 className="text-sm bg-clip-text text-transparent bg-gradient-to-r from-[#044DB6] to-blue-500 font-bold uppercase tracking-tight mb-3">
                  Social Links
                </h4>
                <div className="flex items-center gap-4">
                  {[
                    {
                      icon: <FaLinkedinIn />,
                      link: "https://www.linkedin.com/company/112707331/",
                      color: "hover:bg-[#0077B5] hover:text-white",
                    },
                    {
                      icon: <FaWhatsapp />,
                      link: "https://wa.me/917894689818",
                      color: "hover:bg-[#25D366] hover:text-white",
                    },
                    {
                      icon: <FiInstagram />,
                      link: "https://www.instagram.com/vvspltech",
                      color:
                        "hover:bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:text-white",
                    },
                    {
                      icon: <FaFacebook />,
                      link: "https://www.facebook.com/share/1D4x5YWeff/",
                      color: "hover:bg-[#1877F2] hover:text-white",
                    },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.link}
                      className={`w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 ${social.color}`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* --- Right Column: Form --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto relative"
          >
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#044DB6]/10 via-blue-500/10 to-orange-400/10 blur-xl" />
            <div className="relative bg-white border border-slate-200 rounded-2xl p-10 lg:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2 group">
                    <label className="text-sm font-medium text-slate-700 group-focus-within:text-[#044DB6] transition">
                      Full Name
                    </label>
                    <input
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-[#044DB6] focus:ring-2 focus:ring-[#044DB6]/10 transition-all outline-none"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2 group">
                    <label className="text-sm font-medium text-slate-700 group-focus-within:text-[#044DB6] transition">
                      Email Address
                    </label>
                    <input
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-[#044DB6] focus:ring-2 focus:ring-[#044DB6]/10 transition-all outline-none"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2 group">
                  <label className="text-sm font-medium text-slate-700 group-focus-within:text-[#044DB6] transition">
                    Phone Number
                  </label>
                  <input
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-[#044DB6] focus:ring-2 focus:ring-[#044DB6]/10 transition-all outline-none"
                    placeholder="Enter your phone number"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2 group">
                  <label className="text-sm font-medium text-slate-700 group-focus-within:text-[#044DB6] transition">
                    Project Details
                  </label>
                  <textarea
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-[#044DB6] focus:ring-2 focus:ring-[#044DB6]/10 transition-all outline-none resize-none"
                    placeholder="Briefly describe your project..."
                  />
                </div>

                {/* Status Message */}
                {status && (
                  <p
                    className={`text-sm font-medium ${status.includes("success") ? "text-green-600" : "text-red-600"}`}
                  >
                    {status}
                  </p>
                )}

                {/* CTA */}
                <button
                  disabled={loading}
                  type="submit"
                  className="relative w-full py-3.5 rounded-lg font-medium tracking-wide text-white overflow-hidden group disabled:opacity-70"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#044DB6] to-blue-500" />
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                  <span className="relative flex items-center justify-center gap-2 z-10">
                    {loading ? "Sending..." : "Submit Inquiry"}
                    {!loading && (
                      <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                    )}
                  </span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

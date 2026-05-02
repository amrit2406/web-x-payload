"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiArrowUpRight,
  FiGlobe,
  FiLinkedin,
  FiInstagram,
  FiFacebook,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

// --- TYPES ---
interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const SocialTile = ({ icon, label, href, color }: any) => (
  <a
    href={href}
    className={`flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-transparent transition-all duration-300 hover:bg-white hover:border-slate-100 hover:shadow-md group ${color}`}
  >
    <span className="text-xl text-slate-400 group-hover:text-inherit transition-colors">
      {icon}
    </span>
    <span className="text-[10px] md:text-xs font-black uppercase tracking-wider text-slate-900">
      {label}
    </span>
  </a>
);

const QuickContactCard = ({
  icon,
  title,
  detail,
  subtext,
  href,
  color,
}: any) => (
  <motion.a
    href={href}
    whileHover={{ y: -10 }}
    className="relative overflow-hidden group bg-white border border-blue-100 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.07)] transition-all duration-500"
  >
    <div
      className={`absolute -right-10 -top-10 w-32 h-32 ${color} opacity-[0.03] rounded-full group-hover:scale-[3] transition-transform duration-700`}
    />

    <div className="relative z-10">
      <div
        className={`w-10 h-10 p-2 rounded-xl md:rounded-2xl ${color} text-white flex items-center justify-center mb-6 md:mb-8 shadow-lg shadow-inherit`}
      >
        {icon}
      </div>
      <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 mb-2">
        {title}
      </p>
      <h3 className="text-base md:text-lg font-black text-slate-900 mb-2 group-hover:text-[#FF7E00] transition-colors break-words">
        {detail}
      </h3>
      <p className="text-xs md:text-sm text-slate-500 font-medium italic">{subtext}</p>
    </div>

    <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">
      <FiArrowRight className="text-[#FF7E00] text-xl" />
    </div>
  </motion.a>
);

const ContactPage = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
        body: JSON.stringify(formData),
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
    <div className="bg-white min-h-screen font-sans selection:bg-orange-100">
      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight">
              Get In Touch<span className="text-[#FF7E00]">.</span>
            </h1>
            <p className="mt-6 text-base md:text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
              Whether it's a project, a partnership, or just a conversation —
              we'd love to hear from you. We respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- QUICK CONNECT GRID --- */}
      <section className="pt-12 md:pt-20 -mb-10 relative z-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <QuickContactCard
              icon={<FiMail className="text-2xl md:text-3xl" />}
              title="Email Us"
              detail="info@vvspltech.com"
              subtext="For general inquiries"
              href="mailto:info@vvspltech.com"
              color="bg-blue-500"
            />
            <QuickContactCard
              icon={<FiPhone className="text-2xl md:text-3xl" />}
              title="Call Us"
              detail="+91 7894689818"
              subtext="Mon-Sat, 9:30am - 6:45pm"
              href="tel:+917894689818"
              color="bg-[#FF7E00]"
            />
            <QuickContactCard
              icon={<FiMapPin className="text-2xl md:text-3xl" />}
              title="Location"
              detail="Rasulgarh, Bhubaneswar"
              subtext="Odisha, 751010"
              href="https://www.google.com/maps?q=Block-309/310,+ODYSSA+Business+Center,+Rasulgarh,+Bhubaneswar,+751010"
              color="bg-slate-900"
            />
          </div>
        </div>
      </section>

      {/* --- CONVERSATION HUB & FORM --- */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-slate-50/50 -z-10 skew-x-0 md:skew-x-12 translate-x-0 md:translate-x-20" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 md:gap-16 lg:gap-24 items-start">
            {/* LEFT: Branding */}
            <div className="lg:col-span-6 space-y-10 md:space-y-12">
              <div>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "3rem" }}
                  className="h-1.5 bg-[#FF7E00] mb-6 md:mb-8 rounded-full"
                />
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-6 leading-tight">
                  Let’s start the <br />
                  <span className="text-[#FF7E00]">evolution.</span>
                </h2>
                <p className="text-sm md:text-base text-slate-500 font-medium leading-relaxed max-w-md">
                  Skip the formal gatekeepers. Connect with our culture, see our
                  latest drops, or start a direct thread with the team.
                </p>
              </div>

              {/* Social Grid */}
              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4 md:mb-6">
                  Social Links
                </p>
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <SocialTile icon={<FiLinkedin />} label="LinkedIn" href="https://linkedin.com/company/vvspltech" color="hover:text-[#0077B5]" />
                  <SocialTile icon={<FaWhatsapp />} label="WhatsApp" href="https://wa.me/917894689818" color="hover:text-[#25D366]" />
                  <SocialTile icon={<FiInstagram />} label="Instagram" href="https://instagram.com/vvspltech" color="hover:text-[#E4405F]" />
                  <SocialTile icon={<FiFacebook />} label="Facebook" href="https://facebook.com/vvspltech" color="hover:text-[#1877F2]" />
                </div>
              </div>
            </div>

            {/* RIGHT: Form */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              className="lg:col-span-6 relative"
            >
              <div className="absolute -inset-2 rounded-[2rem] md:rounded-[3rem] bg-gradient-to-r from-[#044DB6]/10 to-orange-400/10 blur-2xl" />
              <div className="relative bg-white border border-slate-200 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 shadow-xl">
                
                <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[11px] font-black uppercase tracking-wider text-slate-400">Full Name</label>
                      <input
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter your Name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#044DB6] focus:ring-2 focus:ring-[#044DB6]/10 transition-all outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-black uppercase tracking-wider text-slate-400">Email</label>
                      <input
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="Enter your Email"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#044DB6] focus:ring-2 focus:ring-[#044DB6]/10 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-400">Phone Number</label>
                    <input
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      type="tel"
                      placeholder="Enter your Phone Number"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#044DB6] focus:ring-2 focus:ring-[#044DB6]/10 transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-400">Message</label>
                    <textarea
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your project..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#044DB6] focus:ring-2 focus:ring-[#044DB6]/10 transition-all outline-none resize-none"
                    />
                  </div>

                  {status && (
                    <p className={`text-xs font-bold ${status.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>
                      {status}
                    </p>
                  )}

                  <button 
                    disabled={loading}
                    type="submit" 
                    className="relative w-full py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] text-white overflow-hidden group disabled:opacity-70"
                  >
                    <div className="absolute inset-0 bg-[#044DB6]" />
                    <div className="absolute inset-0 bg-[#FF7E00] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                    <span className="relative flex items-center justify-center gap-3 z-10">
                      {loading ? "Sending..." : "Send Message"}
                      {!loading && <FiSend />}
                    </span>
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- GLOBAL FOOTPRINT (Map) --- */}
      <section className="py-16 md:py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-[#FF7E00] text-[10px] font-black uppercase tracking-[0.3em]">Visit Us</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter mt-4">Global presence, local focus.</h2>
          </div>

          <div className="relative h-[400px] md:h-[500px] rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white">
            <iframe
              title="Location Map"
              src="https://www.google.com/maps?q=Block-309/310,+ODYSSA+Business+Center,+Rasulgarh,+Bhubaneswar,+751010&output=embed"
              className="w-full h-full grayscale opacity-90 hover:grayscale-0 transition-all duration-700"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-slate-900 rounded-[2.5rem] md:rounded-[4rem] p-10 md:p-24 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter mb-8 leading-tight">
                Ready to build the <br /> 
                <span className="text-[#FF7E00]">future of digital?</span>
              </h2>
              <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
                <Link href="tel:+917894689818" className="px-10 py-5 bg-[#FF7E00] text-white rounded-xl font-black text-[10px] md:text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all">
                  Call Now
                </Link>
                <Link href="/services" className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-xl font-black text-[10px] md:text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                  Our Services <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
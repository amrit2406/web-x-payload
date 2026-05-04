"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import TechStackSection from "@/components/layout/TechStack";

// --- Types ---
interface ServiceItem {
  slug: string;
  title: string;
  desc: string;
  image: string;
  color: string;
  type: "software" | "consulting";
}

// --- Card Component (Original UI) ---
const ServiceCard = ({ title, desc, slug, image, color }: ServiceItem) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group relative flex flex-col h-full justify-between bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500"
  >
    <div className="relative h-44 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-contain transition-transform duration-1000 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
    </div>

    <div className="p-6 flex flex-col flex-grow">
      <div className={`w-12 h-1.5 rounded-full mb-2 bg-gradient-to-r ${color}`} />
      
      <h4 className="text-xl font-bold text-slate-900 mb-3 tracking-tight group-hover:text-[#FF7E00] transition-colors duration-300">
        {title}
      </h4>
      
      <p className="text-slate-700 text-md leading-relaxed mb-6 flex-grow">
        {desc}
      </p>

      <Link
        href={`/services/${slug}`}
        className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-900 group/btn"
      >
        <span className="relative">
          Explore Service
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF7E00] transition-all duration-300 group-hover/btn:w-full" />
        </span>
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 group-hover/btn:bg-[#FF7E00] group-hover/btn:text-white transition-all duration-300">
          <FiArrowRight className="transition-transform group-hover/btn:translate-x-0.5" />
        </div>
      </Link>
    </div>
  </motion.div>
);

const ServicePage = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [activeTab, setActiveTab] = useState<"software" | "consulting">("software");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/services?limit=100");
        const data = await res.json();

        const formatted = data.docs.map((item: any) => ({
          slug: item.slug,
          title: item.title,
          desc: item.description,
          type: item.type,
          image: item.image?.url 
            ? `http://localhost:3001${item.image.url}` 
            : "/fallback.jpg",
          color: item.type === "consulting" 
            ? "from-[#044DB6] to-blue-500" 
            : "from-[#FF7E00] to-orange-400",
        }));

        setServices(formatted);
      } catch (err) {
        console.error("Error fetching services:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const filteredServices = services.filter((s) => s.type === activeTab);

  const TABS_CONFIG = [
    { key: "software", label: "Software Solutions" },
    { key: "consulting", label: "Consulting & Allied" },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* --- Page Hero --- */}
      <section className="pt-32 pb-12 md:pt-48 md:pb-24 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight">
              Our Expertise<span className="text-[#FF7E00]">.</span>
            </h1>
            <p className="mt-4 md:mt-6 text-base md:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
              We bridge the gap between mission-critical engineering and human-centric digital experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- Tabbed Section --- */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Restored Original Tab Bar UI */}
          <div className="flex justify-center mb-16">
            <div className="flex items-center gap-1 bg-white/80 backdrop-blur-xl border border-slate-200 rounded-3xl p-2 shadow-xl shadow-slate-200/50">
              {TABS_CONFIG.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`relative px-8 py-3 rounded-2xl text-sm font-semibold transition-all duration-500 flex items-center gap-2 group overflow-hidden ${
                    activeTab === tab.key ? "text-white shadow-lg" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {/* Dynamic Gradient Background based on tab type */}
                  <div
                    className={`absolute inset-0 transition-all duration-500 ${
                      activeTab === tab.key
                        ? tab.key === "software" 
                          ? "bg-gradient-to-r from-orange-500 to-[#FF7E00] opacity-100" 
                          : "bg-gradient-to-r from-[#044DB6] to-blue-500 opacity-100"
                        : "bg-transparent scale-95 opacity-0 group-hover:bg-slate-100 group-hover:scale-100 group-hover:opacity-100"
                    }`}
                  />
                  <span className="relative z-10">{tab.label}</span>
                  {activeTab === tab.key && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-[shimmer_2s_infinite]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-slate-200 border-t-[#FF7E00] rounded-full animate-spin" />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredServices.map((service) => (
                  <ServiceCard key={service.slug} {...service} />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      <TechStackSection />

      {/* --- Final CTA (Restored Original UI) --- */}
      <section className="py-20 md:py-32 bg-slate-50 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-8 leading-tight">
            Ready to build your <br className="hidden md:block" />
            <span className="text-[#FF7E00]">competitive edge?</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/contact" 
              className="w-full sm:w-auto px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#FF7E00] transition-all shadow-xl"
            >
              Start a Project
            </Link>
            <Link 
              href="tel:+917894689818" 
              className="w-full sm:w-auto px-10 py-5 bg-white border border-slate-200 text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all"
            >
              Call an Expert
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicePage;
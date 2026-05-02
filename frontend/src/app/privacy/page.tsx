"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiInfo,
  FiDatabase,
  FiSettings,
  FiShield,
  FiGlobe,
  FiUserCheck,
  FiRefreshCw,
} from "react-icons/fi";
import { RichText } from "@payloadcms/richtext-lexical/react";

// --- Icon Mapping ---
const getIcon = (title: string) => {
  const map: any = {
    Introduction: FiInfo,
    "Information We Collect": FiDatabase,
    "How We Use Information": FiSettings,
    "Data Protection": FiShield,
    Cookies: FiGlobe,
    "Third Party Services": FiGlobe,
    "Your Rights": FiUserCheck,
    Updates: FiRefreshCw,
  };

  return map[title] || FiInfo;
};

// --- Section UI (same as Terms) ---
const Section = ({ title, icon: Icon, children }: any) => (
  <div className="py-10 md:py-12 border-b border-slate-100 last:border-0">
    <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-16">
      
      <div className="lg:w-1/3">
        <div className="flex items-center gap-3 text-[#FF7E00] font-black mb-3 md:mb-4">
          <div className="w-6 md:w-8 h-[2px] bg-[#FF7E00]" />
          <Icon size={18} />
        </div>

        <h3 className="text-xl md:text-2xl font-black text-slate-900">
          {title}
        </h3>
      </div>

      <div className="lg:w-2/3 prose prose-slate max-w-none">
        <div className="text-slate-600 font-medium leading-relaxed space-y-4 text-sm md:text-base">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const PrivacyPage = () => {
  const [privacy, setPrivacy] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch
  useEffect(() => {
    const fetchPrivacy = async () => {
      try {
        const res = await fetch(
          "http://localhost:3001/api/privacy?where[isActive][equals]=true"
        );

        if (!res.ok) throw new Error("Failed");

        const data = await res.json();

        if (data.docs.length > 0) {
          setPrivacy(data.docs[0]);
        }
      } catch (err) {
        console.error("Privacy fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrivacy();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold">
        Loading...
      </div>
    );
  }

  if (!privacy) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold">
        No Privacy Policy Found
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">

      {/* HERO */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 bg-slate-50 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            
            <h1 className="text-4xl md:text-7xl font-black text-slate-900">
              {privacy.title || "Privacy Policy"}
              <span className="text-[#FF7E00]">.</span>
            </h1>

            <div className="mt-6">
              <span className="bg-slate-900 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                Last Updated: {new Date(privacy.updatedAt).toDateString()}
              </span>

              <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
                Your privacy is important to us. This policy explains how we handle your data.
              </p>
            </div>

          </motion.div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 border border-slate-100 shadow-xl shadow-slate-200/40">

            {privacy.sections?.map((section: any, index: number) => {
              const Icon = getIcon(section.title);

              return (
                <Section key={index} title={section.title} icon={Icon}>
                  <RichText data={section.content} />
                </Section>
              );
            })}

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <div className="pb-24 text-center">
        <p className="text-xs font-black uppercase tracking-widest text-slate-300">
          End of Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default PrivacyPage;
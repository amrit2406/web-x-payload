"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiFileText,
  FiInfo,
  FiAward,
  FiAlertTriangle,
  FiTool,
  FiShield,
  FiCheckSquare,
  FiRefreshCw,
} from "react-icons/fi";
import { RichText } from "@payloadcms/richtext-lexical/react";

// --- Icon Mapping ---
const getIcon = (title: string) => {
  const map: any = {
    Definitions: FiInfo,
    "Use of the Website": FiFileText,
    "Intellectual Property": FiAward,
    "Acceptable Use": FiCheckSquare,
    Disclaimers: FiAlertTriangle,
    "Limitation of Liability": FiTool,
    "Legal Jurisdiction": FiShield,
    "Changes to Terms": FiRefreshCw,
  };

  return map[title] || FiFileText;
};

// --- Section Component (UNCHANGED DESIGN) ---
const TermsSection = ({ title, icon: Icon, children }: any) => (
  <div className="py-10 md:py-12 border-b border-slate-100 last:border-0">
    <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-16">
      <div className="lg:w-1/3">
        <div className="flex items-center gap-3 text-[#FF7E00] font-black mb-3 md:mb-4">
          <div className="w-6 md:w-8 h-[2px] bg-[#FF7E00]" />
          <Icon size={18} />
        </div>
        <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-tight">
          {title}
        </h3>
      </div>

      <div className="lg:w-2/3 prose prose-slate max-w-none">
        <div className="text-slate-600 font-medium leading-relaxed space-y-4 md:space-y-5 text-sm md:text-base">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const TermsAndConditions = () => {
  const [terms, setTerms] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch from Payload
  useEffect(() => {
    const fetchTerms = async () => {
      try {
        const res = await fetch(
          "http://localhost:3001/api/terms?where[isActive][equals]=true"
        );

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();

        if (data.docs.length > 0) {
          setTerms(data.docs[0]);
        }
      } catch (err) {
        console.error("Error fetching terms:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTerms();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold">
        Loading...
      </div>
    );
  }

  // No data
  if (!terms) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold">
        No Terms Found
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen selection:bg-orange-100">
      
      {/* --- HERO --- */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight">
              {terms.title || "Terms & Conditions"}
              <span className="text-[#FF7E00]">.</span>
            </h1>

            <div className="mt-6 md:mt-8 flex flex-col items-center">
              <span className="bg-slate-900 text-white px-4 py-1.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest mb-6 shadow-lg shadow-slate-200">
                Last Updated: {new Date(terms.updatedAt).toDateString()}
              </span>

              <p className="text-base md:text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed px-2">
                Please read these terms carefully before using our website.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- CONTENT --- */}
      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="bg-white rounded-[2rem] md:rounded-[3.5rem] p-6 md:p-16 border border-slate-100 shadow-xl shadow-slate-200/40">

            {/* ✅ Dynamic Sections */}
            {terms.sections?.map((section: any, index: number) => {
              const Icon = getIcon(section.title);

              return (
                <TermsSection
                  key={index}
                  title={section.title}
                  icon={Icon}
                >
                  {/* ✅ Rich Text inside your UI */}
                  <RichText data={section.content} />
                </TermsSection>
              );
            })}

          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <div className="pb-24 text-center">
        <p className="text-xs font-black uppercase tracking-widest text-slate-300">
          End of Terms & Conditions
        </p>
      </div>
    </div>
  );
};

export default TermsAndConditions;
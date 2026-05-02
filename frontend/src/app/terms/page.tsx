"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  FiFileText, FiInfo, FiAward, FiAlertTriangle, 
  FiTool, FiShield, FiCheckSquare, FiRefreshCw 
} from "react-icons/fi";

// --- Sub-Component: Terms Section (Optimized for Readability) ---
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
  return (
    <div className="bg-white min-h-screen selection:bg-orange-100">
      {/* --- 1. HERO BANNER --- */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight">
              Terms & Conditions<span className="text-[#FF7E00]">.</span>
            </h1>
            <div className="mt-6 md:mt-8 flex flex-col items-center">
              <span className="bg-slate-900 text-white px-4 py-1.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest mb-6 shadow-lg shadow-slate-200">
                Last Updated: 28 April 2026
              </span>
              <p className="text-base md:text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed px-2">
                By using this Website, you agree to the following terms, which govern the relationship between you and Veteran Ventures and Services Pvt. Ltd.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- 2. MAIN CONTENT AREA --- */}
      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="bg-white rounded-[2rem] md:rounded-[3.5rem] p-6 md:p-16 border border-slate-100 shadow-xl shadow-slate-200/40">
            
            <TermsSection title="Definitions" icon={FiInfo}>
              <p>
                <strong className="text-slate-900">“VVSPL”, “we”, “us”, or “our”</strong> refers to Veteran Ventures and Services Pvt. Ltd., headquartered in India.
              </p>
              <p>
                <strong className="text-slate-900">“You” or “User”</strong> refers to any individual or entity accessing or using the Website.
              </p>
            </TermsSection>

            <TermsSection title="Use of the Website" icon={FiFileText}>
              <p>
                The content of this Website is provided for general information purposes only and is subject to change without notice. Your use of any information on this Website is entirely at your own risk.
              </p>
            </TermsSection>

            <TermsSection title="Intellectual Property" icon={FiAward}>
              <p>
                All content, including text, design, layout, graphics, logos, and software, is owned by or licensed to VVSPL. You may not reproduce or distribute any content for commercial purposes without prior written consent.
              </p>
            </TermsSection>

            <TermsSection title="Acceptable Use" icon={FiCheckSquare}>
              <p className="font-bold text-slate-900">By using this Website, you agree not to:</p>
              <ul className="space-y-3 pl-2">
                {[
                  "Attempt unauthorized access to our systems.",
                  "Interfere with Website functionality or security.",
                  "Introduce malicious software or harmful code.",
                  "Post unlawful, defamatory, or offensive material."
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start italic text-sm md:text-base text-slate-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7E00] mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </TermsSection>

            <TermsSection title="Disclaimers" icon={FiAlertTriangle}>
              <p>
                The Website is provided on an <strong>“as is”</strong> basis. We do not guarantee uninterrupted operation. Links to third-party sites are provided for convenience and do not signify endorsement.
              </p>
            </TermsSection>

            <TermsSection title="Limitation of Liability" icon={FiTool}>
              <p>
                To the fullest extent permitted by law, VVSPL shall not be liable for any direct or indirect damages arising from the use or inability to use the Website.
              </p>
              <div className="bg-orange-50 p-5 rounded-2xl text-xs md:text-sm border-l-4 border-[#FF7E00] text-slate-700 leading-relaxed">
                <strong>Notice:</strong> Your sole remedy for dissatisfaction with the Website is to discontinue its use immediately.
              </div>
            </TermsSection>

            <TermsSection title="Legal Jurisdiction" icon={FiShield}>
              <p>
                <strong>Governing Law:</strong> These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts located in <strong className="text-slate-900">Gandhinagar, Gujarat</strong>, India.
              </p>
            </TermsSection>

            <TermsSection title="Changes to Terms" icon={FiRefreshCw}>
              <p>
                We may revise these Terms from time to time. Continued use of the Website constitutes your acceptance of such changes.
              </p>
            </TermsSection>

          </div>
        </div>
      </section>

      {/* --- Footer Accent --- */}
      <div className="pb-24 text-center">
        <p className="text-xs font-black uppercase tracking-widest text-slate-300">
          End of Terms & Conditions
        </p>
      </div>
    </div>
  );
};

export default TermsAndConditions;
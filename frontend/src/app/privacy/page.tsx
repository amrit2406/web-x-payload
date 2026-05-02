"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  FiShield, FiLock, FiEye, FiFileText, 
  FiGlobe, FiShare2, FiRefreshCw, FiCheckCircle 
} from "react-icons/fi";

// --- Sub-Component: Policy Section (Mobile Optimized) ---
const PolicySection = ({ title, icon: Icon, children }: any) => (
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
        <div className="text-slate-600 font-medium leading-relaxed space-y-4 md:space-y-6 text-sm md:text-base">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const PrivacyPolicy = () => {
  return (
    <div className="bg-white min-h-screen selection:bg-orange-100">
      {/* --- 1. HERO BANNER --- */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 bg-slate-50 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/50 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight">
              Privacy Policy<span className="text-[#FF7E00]">.</span>
            </h1>
            <div className="mt-6 md:mt-8 flex flex-col items-center">
              <span className="bg-slate-900 text-white px-4 py-1.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest mb-6">
                Last Updated: 28 April 2026
              </span>
              <p className="text-base md:text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed px-2">
                Veteran Ventures and Services Pvt. Ltd. (“VVSPL”) is committed to protecting your privacy and ensuring transparency in how your personal data is handled.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- 2. MAIN CONTENT AREA --- */}
      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="bg-white rounded-[2rem] md:rounded-[3.5rem] p-6 md:p-16 border border-slate-100 shadow-xl shadow-slate-200/40">
            
            <PolicySection title="Introduction" icon={FiFileText}>
              <p>
                This Privacy Policy explains how we collect, use, process, and safeguard your personal information when you visit our website or interact with us. By accessing or using our website, you acknowledge that you have read and understood this Privacy Policy.
              </p>
            </PolicySection>

            <PolicySection title="How We Use Your Data" icon={FiEye}>
              <p>
                When you visit our website, we automatically collect certain technical information such as your IP address, browser type, device information, and pages visited. 
              </p>
              <p>
                We may also use <strong>cookies and similar technologies</strong> to enable proper functioning of the website, remember your preferences, and analyse traffic patterns.
              </p>
              <p>
                If you contact us through forms, we collect personal information such as your name, contact details, and organization solely to respond to your queries.
              </p>
            </PolicySection>

            <PolicySection title="Data Sharing" icon={FiShare2}>
              <p>
                <strong className="text-slate-900">VVSPL does not sell your personal data.</strong> We only share your information with trusted third parties to operate our business effectively:
              </p>
              <ul className="space-y-3 md:space-y-4">
                <li className="flex gap-3 items-start italic text-sm md:text-base">
                  <FiCheckCircle className="text-[#FF7E00] mt-1 shrink-0" />
                  <span>Service providers for hosting, analytics, and communication.</span>
                </li>
                <li className="flex gap-3 items-start italic text-sm md:text-base">
                  <FiCheckCircle className="text-[#FF7E00] mt-1 shrink-0" />
                  <span>Professional advisors such as legal or financial consultants.</span>
                </li>
                <li className="flex gap-3 items-start italic text-sm md:text-base">
                  <FiCheckCircle className="text-[#FF7E00] mt-1 shrink-0" />
                  <span>Government authorities when required by law.</span>
                </li>
              </ul>
            </PolicySection>

            <PolicySection title="International Transfers" icon={FiGlobe}>
              <p>
                As part of our operations, your personal data may be processed or stored in countries outside your place of residence, including <strong>India</strong>. We ensure appropriate safeguards are in place to protect your data.
              </p>
            </PolicySection>

            <PolicySection title="Security & Retention" icon={FiLock}>
              <p className="font-bold text-slate-900">Security Measures:</p>
              <p>
                We take appropriate technical and organizational measures to safeguard your data against unauthorized access. Access is restricted to authorized personnel with a legitimate business need.
              </p>
              <p className="font-bold text-slate-900 mt-4 md:mt-6">Retention Period:</p>
              <p>
                We retain personal data only for as long as necessary to fulfill the purposes for which it was collected, including legal or reporting requirements.
              </p>
            </PolicySection>

            <PolicySection title="Your Rights" icon={FiShield}>
              <p>
                <strong>Right to Withdraw Consent:</strong> Where we rely on your consent to process data, you have the right to withdraw that consent at any time. Once withdrawn, we stop processing for that purpose unless another legal basis applies.
              </p>
            </PolicySection>

            <PolicySection title="Updates to Policy" icon={FiRefreshCw}>
              <p>
                We may update this Privacy Policy to reflect changes in our practices or legal requirements. Updates will be published on this page with a revised “Last Updated” date.
              </p>
            </PolicySection>

          </div>
        </div>
      </section>

      {/* --- Footer Accent --- */}
      <div className="pb-24 text-center">
        <p className="text-xs font-black uppercase tracking-widest text-slate-300">
          End of Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
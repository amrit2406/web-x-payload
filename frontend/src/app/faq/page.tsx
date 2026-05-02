"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiPlus, FiMinus, FiArrowRight
} from "react-icons/fi";
import Link from "next/link";
import { getFAQs } from "@/lib/getFAQs";

// --- Sub-Component: Accordion Item ---
const FAQItem = ({ question, answer, isOpen, onClick }: any) => (
  <motion.div 
    layout
    className={`mb-4 rounded-[1.5rem] md:rounded-3xl border transition-all duration-300 overflow-hidden ${
      isOpen ? "bg-white border-[#0751BC]/60 shadow-lg shadow-blue-500/10" : "bg-white border-blue-100 hover:border-slate-200"
    }`}
  >
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-5 md:p-6 text-left outline-none group"
    >
      <span className={`text-base md:text-lg font-bold tracking-tight transition-colors ${isOpen ? "text-[#FF7E00]" : "text-slate-900 group-hover:text-[#FF7E00]"}`}>
        {question}
      </span>
      <div className={`flex-shrink-0 ml-4 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#0751BC] text-white rotate-180" : "bg-slate-50 text-slate-400 group-hover:bg-slate-100"}`}>
        {isOpen ? <FiMinus size={18} /> : <FiPlus size={18} />}
      </div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0">
            <p className="text-slate-600 text-sm md:text-base font-medium leading-relaxed max-w-3xl border-t border-slate-100 pt-4 md:pt-6">
              {answer}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // const faqs = [
  //   { 
  //     category: "Product", 
  //     question: "How can your technology solutions help grow my business?",
  //     answer: "Our solutions are designed to improve efficiency, reduce manual effort, and create scalable systems that support long-term business growth." 
  //   },
  //   { 
  //     category: "Process", 
  //     question: "What is the typical project timeline for enterprise clients?",
  //     answer: "While every build is unique, our agile infrastructure allows us to move from blueprint to deployment in 45-60 days. We prioritize high-velocity shipping without compromising code integrity." 
  //   },
  //   { 
  //     category: "Security", 
  //     question: "Do you customize solutions based on specific business needs?", 
  //     answer: "Yes, every business is different. We build tailored solutions that align with your goals, operations, and future expansion plans." 
  //   },
  //   { 
  //     category: "General", 
  //     question: "How long does it take to complete a project?", 
  //     answer: "Project timelines vary depending on complexity and scope, but we ensure a structured approach with clear milestones and timely delivery." 
  //   },
  //   { 
  //     category: "General", 
  //     question: "Can you help businesses transition from traditional systems to digital platforms?", 
  //     answer: "Absolutely. We assist in seamless digital transformation, helping businesses move from outdated processes to modern, efficient systems." 
  //   },
  //   { 
  //     category: "General", 
  //     question: "Is your pricing flexible for different business sizes?", 
  //     answer: "Yes, we offer scalable solutions and flexible pricing models to suit startups, growing businesses, and larger enterprises." 
  //   },
  //   { 
  //     category: "General", 
  //     question: "How do I get started with your services?", 
  //     answer: "Digital marketing uses targeted strategies and data-driven campaigns to reach the right audience, attract potential customers, and convert them into qualified leads." 
  //   },
  //   { 
  //     category: "General", 
  //     question: "Can you help improve my brand’s online presence?", 
  //     answer: "Absolutely. We focus on building a strong digital presence through consistent branding, engaging content, and strategic campaign execution." 
  //   },
  // ];

  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchFAQs = async () => {
    try {
      const res = await fetch(
        "http://localhost:3001/api/faqs?where[isActive][equals]=true&sort=order"
      );

      if (!res.ok) throw new Error("Failed to fetch FAQs");

      const data = await res.json();
      setFaqs(data.docs);
    } catch (err) {
      console.error("Error fetching FAQs:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchFAQs();
}, []);

  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* --- Page Hero --- */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight">
              Got Questions<span className="text-[#FF7E00]"> ?</span>
            </h1>
            <p className="mt-6 text-base md:text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed px-2">
              Find answers to common inquiries about our tech, process, and how we're reshaping the digital landscape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- FAQ Accordion Section --- */}
      <section className="py-12 md:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-2">
            {/* {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))} */}
            {loading ? (
              <p className="text-center text-gray-500">Loading FAQs...</p>
            ) : (
              <div className="space-y-2">
                {faqs.map((faq, index) => (
                  <FAQItem
                    key={faq.id || index}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openIndex === index}
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- Professional CTA Section --- */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-slate-900">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-[60%] h-full bg-[#044DB6]/20 blur-[80px] md:blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-[40%] h-full bg-[#FF7E00]/10 blur-[80px] md:blur-[100px] rounded-full translate-y-1/2 -translate-x-1/4" />
            
            <div className="relative z-10 px-6 py-16 md:p-20 flex flex-col items-center text-center">
              <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter leading-tight max-w-4xl">
                Ready to build the <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-[#FF7E00] pr-2">next big thing?</span>
              </h2>
              <p className="text-slate-400 mt-6 text-base md:text-xl font-medium max-w-xl leading-relaxed">
                Our support squad is standing by. Let’s discuss your architecture and scale your vision.
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link href="/contact"
                  className="px-10 py-4 md:py-5 bg-[#FF7E00] text-white rounded-xl md:rounded-2xl font-black text-sm md:text-lg shadow-xl shadow-orange-500/20 hover:bg-[#ff912b] transition-all text-center"
                >
                  Contact Us
                </Link>
                <Link href="/services" 
                  className="px-10 py-4 md:py-5 bg-white/5 border border-white/10 text-white rounded-xl md:rounded-2xl font-black text-sm md:text-lg transition-all backdrop-blur-md text-center hover:bg-white/10"
                >
                  Our Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;
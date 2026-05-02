"use client";
import React from "react";
import { motion } from "framer-motion";
import { FiLinkedin } from "react-icons/fi";
import Link from "next/link";

// --- Sub-Component: Horizontal Leader Card (Mobile Optimized) ---
const LeaderCard = ({ name, role, image, bio, links }: any) => (
  <div className="group bg-white border border-blue-100 rounded-[2rem] md:rounded-[2.5rem] p-4 md:p-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 mb-8 last:mb-0">
    <div className="flex flex-col lg:flex-row gap-6 md:gap-10 lg:items-start">
      
      {/* Left Section: Image */}
      <div className="relative w-full lg:w-1/3 aspect-[4/5] sm:aspect-video lg:aspect-[4/5] shrink-0 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-slate-100 shadow-inner">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Mobile-only role badge */}
        <div className="absolute top-4 left-4 lg:hidden">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[9px] font-black text-[#FF7E00] uppercase tracking-widest shadow-sm">
                {role}
            </span>
        </div>
      </div>

      {/* Right Section: Content */}
      <div className="flex flex-col flex-grow">
        <div className="mb-4 md:mb-6">
          <p className="hidden lg:block text-[#FF7E00] font-black uppercase tracking-[0.2em] text-[10px] mb-2">
            {role}
          </p>
          <h3 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            {name}
          </h3>
          <div className="h-1 w-12 bg-[#FF7E00] mt-3 rounded-full lg:hidden" />
        </div>

        <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-lg mb-6 md:mb-8">
          {bio}
        </p>

        {/* Social Links */}
        <div className="flex gap-3 mt-auto border-t border-slate-50 pt-6">
          {links.linkedin && (
            <a
              href={links.linkedin}
              className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-[#0077B5] hover:text-white transition-all shadow-sm"
              aria-label={`${name} LinkedIn`}
            >
              <FiLinkedin size={20} />
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
);

const LeadershipPage = () => {
  const leaders = [
    {
      name: "LT. Col. Anil Tripathi, Sena Medal (Retd.)",
      role: "Chairman cum Founder Director",
      image: "/assets/img11.png",
      bio: "A decorated Army veteran and Sena Medal awardee, Anil Tripathi is a mission-driven leader with over two decades of operational excellence in the Army Service Corps and an alumni of IIM Bangalore, India Institute of Financial Management Faridabad, National Institute of Mass Communication (JNU) New Delhi and Executive MBA in operations from Mumbai. An expert in defence logistics, strategic supply chains, crisis response, and large-scale administration, he successfully built and led a high-performing logistics enterprise in the port and integrated supply chain sector. Today, he is charting a new course — transitioning from physical logistics to digital force multiplication. Through Veteran Ventures Pvt Ltd, he is spearheading next-generation IT solutions designed to address real-world defence and civil challenges. His vision is clear: leverage technology as a strategic enabler to enhance national capability, operational efficiency, and secure digital ecosystems. With disciplined execution and a future-ready mindset, he is positioning the company at the intersection of defence expertise and digital innovation.",
      links: { linkedin: "https://in.linkedin.com/in/anil-tripathi-13887819?utm_source=share&utm_medium=member_mweb&utm_campaign=share_via&utm_content=profile", twitter: "#" },
    },
    {
      name: "Ankit Tripathi",
      role: "Additional Director",
      image: "/assets/img22.png",
      bio: "An MBA and BCom graduate from PDPU Gandhinagar, Ankit brings structured business strategy and growth-oriented leadership to the organization. Having actively managed operations and expansion initiatives, he now drives digital transformation efforts, ensuring scalable systems, strong governance, and technology-led value creation. Ankit Tripathi has expertised himself in futurestic digital revolution and financial growth. He is deeply immersed in AI and ML innovation, leveraging emerging technologies to optimize decision-making, enhance operational intelligence, and unlock next-generation business opportunities.",
      links: { linkedin: "#", github: "#" },
    },
    {
      name: "Dattavi Jariwala Tripathi",
      role: "Founder Director",
      image: "/assets/img33.png",
      bio: "With a BA and MA in Clinical Psychology, Dattavi contributes a human-centric dimension to leadership, organizational design, and stakeholder engagement. Strengthening the technology backbone in support with her life partner who is MTech – Computer Science, BTech – Electronics), whose technical expertise supports the company’s ambition to build secure, intelligent, and impact-driven digital solutions. Dattavi herself is involved in Network Security domain to extend her expertise to clients and giants of digital world",
      links: { linkedin: "https://in.linkedin.com/in/dattavii?utm_source=share&utm_medium=member_mweb&utm_campaign=share_via&utm_content=profile", github: "#", twitter: "#" },
    },
    {
      name: "Priyanka Tripathi Kriech",
      role: "Executive Director",
      image: "/assets/img44.png",
      bio: "Based in Horgan, Zurich, Switzerland, and educated at London School of Economics and Political Science (LSE), she combines global financial acumen with a refined understanding of international economic and political dynamics. With over four years of entrepreneurial leadership, she leverages specialized knowledge of off-market digital assets to deliver exclusive investment opportunities to a discerning clientele. Drawing on a strong foundation in Salesforce B2B commerce and experience across asset management and sales, she provides tailored, trust-driven solutions. She has multilingual cultural insight, enabling seamless navigation of complex international markets.",
      links: { linkedin: "https://ch.linkedin.com/in/priyankatripathi91?utm_source=share&utm_medium=member_mweb&utm_campaign=share_via&utm_content=profile" },
    },
  ];

  return (
    <div className="bg-white min-h-screen selection:bg-orange-100">
      {/* --- Page Hero --- */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-20 bg-slate-50 border-b border-slate-100 text-center">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight">
              The Leadership<span className="text-[#FF7E00]">.</span>
            </h1>

            <p className="mt-6 text-base md:text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto px-4">
              A collective of strategic thinkers and creators dedicated to building secure, impact-driven digital infrastructure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- Leadership Section --- */}
      <section className="py-12 md:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col">
            {leaders.map((leader, index) => (
              <LeaderCard key={index} {...leader} />
            ))}
          </div>
        </div>
      </section>

      {/* --- Join the Leadership --- */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="p-1 border border-slate-200 rounded-[2.5rem] md:rounded-[3.5rem]">
            <div className="bg-slate-50 rounded-[2.2rem] md:rounded-[3rem] py-16 md:py-24 px-6 md:px-10">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-6 leading-tight">
                Think you can lead <br /> a <span className="text-[#FF7E00]">Squad?</span>
              </h2>
              <p className="text-slate-500 font-medium text-base md:text-lg max-w-xl mx-auto mb-10">
                We are always looking for visionary Technical Leads and Growth Strategists to help scale our vision.
              </p>
              <Link 
                href="/careers" 
                className="inline-block px-10 py-5 bg-[#FF7E00] text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-[0_20px_50px_rgba(255,126,0,0.2)]"
              >
                View Executive Roles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LeadershipPage;
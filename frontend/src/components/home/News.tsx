"use client";
import { motion } from "framer-motion";
import { FiExternalLink, FiGlobe, FiTrendingUp } from "react-icons/fi";

const EXTERNAL_NEWS = [
  {
    id: 1,
    source: "TechCrunch",
    title: "VVS Global closes Series B to accelerate Edge AI deployment",
    url: "https://techcrunch.com", // Replace with real link
    image:
      "https://images.unsplash.com/photo-1777197255275-0c5d564c844f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Funding",
    logo: <FiGlobe className="text-blue-600" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    id: 2,
    source: "Forbes",
    title:
      "How intelligent technology is redefining sustainable growth in 2026",
    url: "https://forbes.com",
    image:
      "https://images.unsplash.com/photo-1776518411187-de29b9b1bcc1?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Feature",
    logo: <FiTrendingUp className="text-orange-600" />,
    gradient: "from-[#FF7E00] to-orange-600",
  },
  {
    id: 3,
    source: "Wired",
    title: "The data-driven insights behind the next generation of software",
    url: "https://wired.com",
    image:
      "https://images.unsplash.com/photo-1776695965745-e8bcedaaa8e0?q=80&w=2143&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Analysis",
    logo: <FiExternalLink className="text-slate-600" />,
    gradient: "from-slate-700 to-slate-900",
  },
];

const PressSection = () => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Glows to match Hero vibe */}
      {/* <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-orange-200/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-200/20 blur-[120px] rounded-full" /> */}

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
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

          <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7E00] to-orange-600 italic">
              Trending
            </span>{" "}
            news around us.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXTERNAL_NEWS.map((news, idx) => (
            <motion.a
              key={news.id}
              href={news.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative block h-[420px] rounded-[2.5rem] overflow-hidden"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${news.image})`, // Add your images
                }}
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Subtle color tint */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${news.gradient} opacity-20`}
              />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-8 text-white">
                {/* Top */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80">
                    {news.source}
                  </span>

                  <FiExternalLink className="opacity-60 group-hover:opacity-100 group-hover:rotate-12 transition-all" />
                </div>

                {/* Middle */}
                <div>
                  <h3 className="text-2xl font-bold leading-tight mb-4">
                    "{news.title}"
                  </h3>
                </div>

                {/* Bottom */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase opacity-70">
                    {news.category}
                  </span>

                  {/* Button */}
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white text-black shadow-[3px_3px_0px_rgba(0,0,0,0.3)] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                    <FiExternalLink size={14} />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom decorative wave-style line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          className="h-[1px] bg-gradient-to-r from-transparent via-orange-300 to-transparent mt-20 opacity-50"
        />
      </div>
    </section>
  );
};

export default PressSection;

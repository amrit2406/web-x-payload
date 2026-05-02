"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import Link from "next/link";

// --- Card ---
const GalleryCard = ({ image, title, category }: any) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.3 }}
    className="group bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
  >
    <div className="aspect-[4/3] overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
    </div>
  </motion.div>
);

const GalleryPage = () => {
  const [items, setItems] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch from Payload
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch(
          "http://localhost:3001/api/gallery?where[isActive][equals]=true"
        );

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();

        // Transform Payload → UI format
        const formatted = data.docs.map((item: any) => ({
          id: item.id,
          title: item.title,
          category: item.category || "General",
          image: item.image?.url
            ? `http://localhost:3001${item.image.url}`
            : "/fallback.jpg",
        }));

        setItems(formatted);
      } catch (err) {
        console.error("Gallery fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  // ✅ Dynamic Categories
  const categories = [
    "All",
    ...Array.from(new Set(items.map((i) => i.category))),
  ];

  const filteredItems =
    filter === "All"
      ? items
      : items.filter((i) => i.category === filter);

  return (
    <div className="bg-white min-h-screen">

      {/* HERO */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-20 bg-slate-50 border-b border-slate-100 text-center">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight">
              Behind the Pixels<span className="text-[#FF7E00]">.</span>
            </h1>
            <p className="mt-4 md:mt-6 text-base md:text-xl text-slate-500 font-medium">
              Moments, culture, and the evolution of our workspace.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ✅ FILTER BUTTONS (NEW) */}
      {/* <section className="pt-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                filter === cat
                  ? "bg-[#FF7E00] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section> */}

      {/* GRID */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {loading ? (
            <p className="text-center">Loading gallery...</p>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <GalleryCard key={item.id} {...item} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-[3rem] bg-slate-50 p-12 md:p-24 border border-slate-100 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8">
                Ready to be in the{" "}
                <span className="text-[#FF7E00]">next shot?</span>
              </h2>

              <Link
                href="/careers"
                className="inline-flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-2xl font-black hover:bg-[#FF7E00]"
              >
                Join the Team <FiExternalLink />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
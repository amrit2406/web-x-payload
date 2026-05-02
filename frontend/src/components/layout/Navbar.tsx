"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt4, HiOutlineX, HiChevronDown } from "react-icons/hi";
import { 
  FiArrowUpRight, 
  FiHelpCircle, 
  FiImage, 
  FiEdit3, 
  FiChevronRight 
} from "react-icons/fi";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  // Prevent background scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/industries" },
    { name: "Careers", href: "/careers" },
    { name: "Leadership", href: "/leadership" },
  ];

  const moreLinks = [
    { name: "FAQ", href: "/faq", icon: <FiHelpCircle /> },
    { name: "Gallery", href: "/gallery", icon: <FiImage /> },
    { name: "Blogs", href: "/blogs", icon: <FiEdit3 /> },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-[100] flex justify-center p-2 pointer-events-none">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`
          relative pointer-events-auto flex items-center justify-between px-4 py-0 rounded-2xl
          transition-all duration-500 border
          ${isScrolled
            ? "w-full max-w-6xl bg-white/80 backdrop-blur-xl border-black/10 shadow-lg"
            : "w-full max-w-7xl bg-transparent border-transparent"
          }
        `}
      >
        {/* Brand */}
        <Link href="/" className="relative z-10">
          <img
            src="/assets/logo.svg"
            alt="Logo"
            className="w-18 h-18 md:w-22 md:h-22 object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-2 z-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-4 py-2 text-md font-bold text-slate-900 hover:text-orange-500 transition-colors"
            >
              {link.name}
            </Link>
          ))}

          {/* More Dropdown (Desktop) */}
          <div
            className="relative"
            onMouseEnter={() => setIsMoreOpen(true)}
            onMouseLeave={() => setIsMoreOpen(false)}
          >
            <button className="px-4 py-2 text-md font-bold flex items-center gap-1 text-slate-900">
              More
              <HiChevronDown className={`transition-transform ${isMoreOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {isMoreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-48"
                >
                  <div className="bg-white border border-black/10 rounded-xl p-2 shadow-xl">
                    {moreLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 text-black font-semibold transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4 z-10">
          <Link
            href="/contact"
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black text-white text-sm font-bold hover:bg-orange-600 transition-all"
          >
            Schedule a call <FiArrowUpRight />
          </Link>

          <button
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-black text-white"
          >
            <HiMenuAlt4 size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[150] flex flex-col pointer-events-auto lg:hidden"
          >
            {/* Header - Fixed */}
            <div className="flex items-center justify-between p-6 border-b">
              <img src="/assets/logo.svg" alt="Logo" className="w-18 h-18" />
              <button
                onClick={() => setIsMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-black active:scale-90 transition-transform"
              >
                <HiOutlineX size={24} />
              </button>
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto">
              <div className="px-4 py-2 space-y-1">
                {/* <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Main Menu</p> */}
                
                {[...navLinks, ...moreLinks].map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center justify-between py-2 px-4 border-b border-slate-50 text-lg font-bold text-slate-900 active:text-orange-500"
                    >
                      {link.name}
                      <FiChevronRight className="text-slate-300" size={18} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Footer - Fixed at bottom */}
            <div className="p-6 border-t bg-slate-50">
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-orange-500 text-white text-md font-bold shadow-lg shadow-orange-200"
              >
                Schedule a call <FiArrowUpRight />
              </Link>
                {/* <div className="flex justify-center gap-6 mt-6 text-slate-400 text-sm font-medium">
                  <Link href="/privacy" onClick={() => setIsMenuOpen(false)}>Privacy</Link>
                  <Link href="/terms" onClick={() => setIsMenuOpen(false)}>Terms</Link>
                </div> */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
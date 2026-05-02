import Link from "next/link";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#030712] rounded-t-[3rem] text-slate-300 overflow-hidden mt-10 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">
        
        {/* Company Info */}
        <div className="space-y-6">
          <h2 className="text-white text-2xl font-bold">
            Veteran Ventures and Services Pvt. Ltd.
          </h2>
          <p className="text-sm leading-relaxed max-w-xs">
            We build scalable software and AI-powered solutions to help businesses grow smarter.
            Engineering impact with architectural precision.
          </p>
          <div className="flex gap-4">
            {[
              { icon: <FaLinkedinIn />, href: "https://www.linkedin.com/company/112707331/" },
              { icon: <FaWhatsapp />, href: "https://wa.me/917894689818" },
              { icon: <FaInstagram />, href: "https://www.instagram.com/vvspltech" },
              { icon: <FaFacebookF />, href: "https://www.facebook.com/share/1D4x5YWeff/" },
            ].map((social, i) => (
              <a 
                key={i} 
                href={social.href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-[#FF7E00] hover:text-white hover:border-[#FF7E00] transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Company</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="hover:text-[#FF7E00] transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-[#FF7E00] transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-[#FF7E00] transition-colors">Services</Link></li>
            <li><Link href="/leadership" className="hover:text-[#FF7E00] transition-colors">Leadership</Link></li>
            <li><Link href="/careers" className="hover:text-[#FF7E00] transition-colors">Careers</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Expertise</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/services/edtech" className="hover:text-[#FF7E00] transition-colors">Edu Tech</Link></li>
            <li><Link href="/services/defence" className="hover:text-[#FF7E00] transition-colors">Defence Grade</Link></li>
            <li><Link href="/services/hrms" className="hover:text-[#FF7E00] transition-colors">HRMS & ERP</Link></li>
            <li><Link href="/services/ui-ux-design" className="hover:text-[#FF7E00] transition-colors">UI/UX Design</Link></li>
            <li><Link href="/services/back-office-automation" className="hover:text-[#FF7E00] transition-colors">Automation</Link></li>
          </ul>
        </div>

        {/* Quick Links / Support */}
        <div>
          <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Support</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/contact" className="hover:text-[#FF7E00] transition-colors">Contact Support</Link></li>
            <li><Link href="/faq" className="hover:text-[#FF7E00] transition-colors">Help & FAQ</Link></li>
            <li><Link href="/blogs" className="hover:text-[#FF7E00] transition-colors">Latest Blogs</Link></li>
            <li><a href="mailto:info@vvspltech.com" className="hover:text-[#FF7E00] transition-colors">info@vvspltech.com</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 border-t border-slate-800/50 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-widest">
        <p>© {new Date().getFullYear()} Veteran Ventures and Services Pvt. Ltd.</p>
        <div className="flex gap-8">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms & Condition</Link>
        </div>
      </div>
    </footer>
  );
}
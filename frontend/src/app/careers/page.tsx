import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCpu,
  FiCoffee,
  FiGlobe,
  FiZap,
  FiClock,
} from "react-icons/fi";
import Link from "next/link";

// --- Fetch Jobs ---
async function getJobs() {
  const res = await fetch(
    `http://localhost:3001/api/jobs?limit=100`,
    { cache: "no-store" }
  );

  const data = await res.json();
  return data.docs || [];
}

// --- Benefit Card (UNCHANGED UI) ---
const BenefitCard = ({ icon: Icon, title, desc }: any) => (
  <div className="p-6 md:p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-[#FF7E00]/30 transition-colors group">
    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#FF7E00] mb-6 group-hover:scale-110 transition-transform">
      <Icon size={24} />
    </div>
    <h4 className="text-xl font-black text-slate-900 mb-3">{title}</h4>
    <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base">{desc}</p>
  </div>
);

// --- Job Row (UNCHANGED UI) ---
const JobRow = ({ title, type, location }: any) => (
  <div className="group flex flex-col md:flex-row md:items-center justify-between p-6 border-b border-slate-100 hover:bg-slate-50/50 transition-all cursor-pointer">
    <div className="mb-5 md:mb-0">
      <h4 className="text-lg font-black text-slate-900 group-hover:text-[#FF7E00] transition-colors">
        {title}
      </h4>
      <div className="flex flex-wrap gap-3 md:gap-4 mt-2">
        <span className="flex items-center gap-1 text-[10px] md:text-sm text-slate-400 uppercase tracking-widest font-bold">
          <FiClock size={14} /> {type}
        </span>
        <span className="flex items-center gap-1 text-[10px] md:text-sm text-slate-400 uppercase tracking-widest font-bold">
          <FiGlobe size={14} /> {location}
        </span>
      </div>
    </div>
    <a
      href={`mailto:hr@vvspltech.com?subject=Application%20for%20${encodeURIComponent(title)}`}
      className="inline-flex items-center gap-2 font-black text-[11px] md:text-sm uppercase tracking-widest text-slate-900 hover:translate-x-2 transition-transform border border-slate-200 md:border-none w-fit px-4 py-2 md:p-0 rounded-full"
    >
      Apply Now <FiArrowRight className="text-[#FF7E00]" />
    </a>
  </div>
);

// --- PAGE ---
export default async function CareerPage() {
  const jobs = await getJobs();

  // group by department
  const engineeringJobs = jobs.filter((j: any) => j.department === "engineering");
  const consultingJobs = jobs.filter((j: any) => j.department === "consulting");

  return (
    <div className="bg-white min-h-screen selection:bg-orange-100">

      {/* HERO (UNCHANGED) */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900">
            Join the Squad<span className="text-[#FF7E00]">.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            We don’t just fill seats; we empower engineers, creators, and thinkers to build the future of digital infrastructure.
          </p>
        </div>
      </section>        
      
      {/* --- SECTION 1: CULTURE & BENEFITS --- */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
            <BenefitCard
              icon={FiCpu}
              title="Tech Sovereignty"
              desc="Work with the latest stacks (Next.js, Rust, AI/ML) and contribute to proprietary enterprise products."
            />
            <BenefitCard
              icon={FiZap}
              title="Hyper Growth"
              desc="A meritocratic environment where your impact is measured by code quality and creative problem-solving."
            />
            <BenefitCard
              icon={FiCoffee}
              title="Remote-First"
              desc="We value output over hours. Work from anywhere in the world with a flexible, high-trust schedule."
            />
          </div>

          {/* Featured Image/Culture Block */}
          <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden aspect-[4/5] sm:aspect-[16/9] md:aspect-[21/9] border border-slate-200">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
              className="w-full h-full object-cover"
              alt="Team Culture"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex items-end p-8 md:p-12">
              <p className="text-white text-xl md:text-2xl font-black max-w-xl leading-snug">
                "Innovation happens when we stop following best practices and
                start creating them."
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* JOBS (DYNAMIC NOW) */}
      <section className="py-16 md:py-24 bg-slate-50/50 border-y border-slate-50/50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          <h2 className="text-3xl md:text-5xl font-black mb-12">
            Build with us.
          </h2>

          {/* Engineering */}
          {engineeringJobs.length > 0 && (
            <div className="mb-12">
              <h3 className="text-xs font-black uppercase text-slate-400 mb-6 px-2">
                Engineering
              </h3>
              <div className="bg-white rounded-2xl border border-slate-100 shadow overflow-hidden">
                {engineeringJobs.map((job: any) => (
                  <JobRow
                    key={job.id}
                    title={job.title}
                    type={job.type}
                    location={job.location}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Consulting */}
          {consultingJobs.length > 0 && (
            <div>
              <h3 className="text-xs font-black uppercase text-slate-400 mb-6 px-2">
                Consulting & Growth
              </h3>
              <div className="bg-white rounded-2xl border border-slate-100 shadow overflow-hidden">
                {consultingJobs.map((job: any) => (
                  <JobRow
                    key={job.id}
                    title={job.title}
                    type={job.type}
                    location={job.location}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      </section>
      
      {/* --- FINAL CTA: PERKS & STATS --- */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 md:mb-20">
            <div>
              <p className="text-3xl md:text-4xl font-black text-slate-900">20+</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Nationalities</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-black text-[#FF7E00]">4.9</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Glassdoor Rating</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-black text-slate-900">0%</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Ego Policy</p>
            </div>
            <div>
              <p className="text-2xl md:text-4xl font-black text-[#044DB6]">UNLIMITED</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Learning Budget</p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-[2rem] md:rounded-[3rem] py-16 md:py-20 px-6 md:px-10 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl md:text-5xl font-black text-white tracking-tighter mb-8 md:mb-10 leading-tight">
                Become a part of the <br />
                <span className="text-[#FF7E00]">proprietary revolution.</span>
              </h2>
              <Link href="tel:+917894689818" className="inline-block px-8 md:px-12 py-4 md:py-5 bg-white text-slate-900 rounded-xl md:rounded-2xl font-black hover:bg-[#FF7E00] hover:text-white transition-all text-sm md:text-base">
                Call for more details
              </Link>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 pointer-events-none">
              <div className="w-full h-full bg-[radial-gradient(circle,rgba(255,126,0,0.15)_0%,transparent_70%)]" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
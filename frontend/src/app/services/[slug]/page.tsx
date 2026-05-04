import { notFound } from "next/navigation";
import Link from "next/link";
import {
  FiArrowRight,
  FiCheckCircle,
  FiCode,
  FiServer,
  FiLayers,
  FiActivity,
} from "react-icons/fi";

// ✅ Fetch from Payload (Server Side)
async function getService(slug: string) {
  const res = await fetch(
    `http://localhost:3001/api/services?where[slug][equals]=${slug}&limit=1`,
    {
      cache: "no-store",
    },
  );

  const data = await res.json();

  if (!data.docs || data.docs.length === 0) return null;

  const item = data.docs[0];

  return {
    title: item.title,
    tagline: item.tagline,
    overview: item.overview,
    content: item.content,
    features: item.features || [],
    techStack: item.techStack || [],
    image: item.image?.url
      ? `http://localhost:3001${item.image.url}`
      : "/fallback.jpg",
  };
}

// ✅ Page Component (Server Component)
export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params; // ✅ FIX

  const service = await getService(slug);

  if (!service) return notFound();

  return (
    <div className="bg-white min-h-screen text-slate-900 selection:bg-orange-100">
      {/* HERO */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl">
            <nav className="flex items-center gap-2 text-sm font-medium text-slate-400 mb-8">
              <Link href="/services" className="hover:text-orange-500">
                Services
              </Link>
              <span>/</span>
              <span className="text-slate-900">{service.title}</span>
            </nav>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {service.title}
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl">
              {service.tagline}. {service.overview}
            </p>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* LEFT */}
            <div className="lg:col-span-8">
              <div className="aspect-video mb-12 overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h2 className="text-3xl font-bold mb-6">
                Execution & Architecture
              </h2>

              {/* ⚠️ Simple RichText fallback */}
              <p className="text-lg text-slate-600 leading-relaxed mb-12">
                {service.content?.root?.children?.[0]?.children?.[0]?.text ||
                  ""}
              </p>

              {/* FEATURES */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {service.features.map((feature: any, i: number) => (
                  <div
                    key={i}
                    className="flex gap-4 p-6 rounded-xl border border-slate-100 bg-slate-50/50"
                  >
                    <FiCheckCircle className="text-orange-500 text-xl mt-1" />
                    <div>
                      <h3 className="font-bold mb-2">{feature.title}</h3>
                      <p className="text-sm text-slate-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 space-y-8">
                {/* TECH STACK */}
                <div className="p-8 rounded-2xl bg-slate-900 text-white shadow-xl">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-orange-400 mb-8">
                    Technical DNA
                  </h3>

                  <div className="space-y-8">
                    {service.techStack.map((tech: any, i: number) => (
                      <div key={i} className="flex gap-4">
                        <div className="text-orange-400 text-xl mt-1">
                          {i === 0 ? (
                            <FiCode />
                          ) : i === 1 ? (
                            <FiServer />
                          ) : (
                            <FiLayers />
                          )}
                        </div>

                        <div>
                          <p className="text-xs text-slate-400 uppercase mb-1">
                            {tech.category}
                          </p>
                          <p className="text-sm">{tech.tools}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="p-8 rounded-2xl border border-slate-200 bg-white">
                  <h4 className="font-bold mb-2">Ready to deploy?</h4>
                  <p className="text-sm text-slate-500 mb-6">
                    Schedule a technical consultation with our engineering team.
                  </p>

                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600"
                  >
                    Get Started <FiArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Let's build the future of{" "}
            <span className="text-orange-500">{service.title}</span> together.
          </h2>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:scale-105"
            >
              Start Your Project
            </Link>

            <Link
              href="tel:+917894689818"
              className="px-8 py-4 bg-white border border-slate-200 rounded-full font-bold hover:bg-slate-50"
            >
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

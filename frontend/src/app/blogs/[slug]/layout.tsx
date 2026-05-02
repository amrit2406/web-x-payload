import type { ReactNode } from "react";

export const dynamicParams = true; // ✅ Allow all dynamic slugs

// Optional: Pre-generate known slugs for better performance
// Remove or update this list based on your actual blog slugs
const BLOG_SLUGS = ["saas-ideas-2026", "how-ai-is-transforming-saas-products", "digital-marketing-ai"] as const;

export async function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }));
}

export default function BlogSlugLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
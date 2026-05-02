"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { FiArrowLeft, FiClock } from "react-icons/fi";
import { RichText } from "@payloadcms/richtext-lexical/react";

const ProfessionalBlog = ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [slug, setSlug] = useState<string>("");

  // Extract slug from params (params is a Promise in Next.js 15+)
  useEffect(() => {
    const getSlug = async () => {
      if (params) {
        const resolvedParams = await params;
        setSlug(resolvedParams.slug);
      }
    };
    getSlug();
  }, [params]);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
  });

  // Fetch Blog from Payload
  useEffect(() => {
    if (!slug) return;

    const fetchBlog = async () => {
      setLoading(true);
      setError(null);

      try {
        // Debug: Log the slug
        console.log("🔍 Debug - Slug:", slug);
        console.log(
          "🔍 Debug - API URL:",
          `http://localhost:3001/api/blogs?where[slug][equals]=${slug}`,
        );

        const res = await fetch(
          `http://localhost:3001/api/blogs?where[slug][equals]=${slug}`,
        );

        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        const data = await res.json();

        // Debug: Log the API response
        console.log("🔍 Debug - API Response:", data);

        // Handle empty docs array
        if (!data.docs || !data.docs.length) {
          console.log("🔍 Debug - No blog found with slug:", slug);
          setError("Post Not Found");
          setPost(null);
        } else {
          setPost(data.docs[0]);
          console.log("🔍 Debug - Blog loaded:", data.docs[0].title);
          console.log("🔍 Debug - Content structure:", data.docs[0].content); // Debug rich text structure
        }
      } catch (err) {
        console.error("🔍 Debug - Error fetching blog:", err);
        setError("Failed to load blog post");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold">
        Loading...
      </div>
    );
  }

  // Error / Not Found state
  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            {error || "Post Not Found"}
          </h1>
          <p className="text-slate-500 mb-8">
            The blog post you're looking for doesn't exist or has been removed.
          </p>
          <Link
            href="/blogs"
            className="inline-flex items-center px-6 py-3 bg-[#FF7E00] text-white font-bold rounded-lg hover:bg-orange-600 transition-all"
          >
            <FiArrowLeft className="mr-2" />
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans antialiased">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-indigo-600 origin-left z-50"
        style={{ scaleX }}
      />

      {/* --- Back Button --- */}
      {/* <div className="max-w-4xl mx-auto px-6 pt-10">
        <Link
          href="/blog"
          className="inline-flex items-center text-sm text-slate-500 hover:text-[#FF7E00]"
        >
          <FiArrowLeft className="mr-2" />
          Back to Blogs
        </Link>
      </div> */}

      {/* --- Hero Section --- */}
      <header className="pt-10 pb-12 md:pt-30 md:pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Category + Meta */}
          {/* <div className="flex items-center gap-4 mb-6">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase px-3 py-1 bg-slate-100 rounded text-slate-600">
              {post.category || "Tech"}
            </span>

            <span className="flex items-center gap-1 text-sm text-slate-400">
              <FiClock />
              {new Date(post.createdAt).toDateString()}
            </span>
          </div> */}

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            {post.title}
          </h1>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-lg text-slate-600 leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </div>
      </header>

      {/* --- Featured Image --- */}
      {post.featuredImage?.url && (
        <div className="max-w-5xl mx-auto px-6">
          <img
            src={`http://localhost:3001${post.featuredImage.url}`}
            alt={post.title}
            className="rounded-2xl w-full object-cover aspect-video shadow-xl shadow-slate-200"
          />
        </div>
      )}

      {/* --- Content --- */}
      <main className="max-w-5xl mx-auto px-6 py-16">
        <article
          className="
            prose prose-neutral max-w-none
            prose-headings:scroll-mt-24
            prose-h1:mt-0 prose-h1:text-4xl prose-h1:font-extrabold prose-h1:tracking-tight
            prose-h2:mt-10 prose-h2:text-2xl prose-h2:font-bold prose-h2:tracking-tight
            prose-h3:mt-8 prose-h3:text-xl prose-h3:font-semibold
            prose-p:my-4 prose-p:leading-7
            prose-ul:my-4 prose-ol:my-4 prose-li:my-1
            prose-blockquote:my-6 prose-blockquote:border-l-4 prose-blockquote:border-gray-300
            prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-gray-700
            prose-a:text-blue-600 prose-a:underline hover:prose-a:text-blue-700
          "
        >
          {/* {process.env.NODE_ENV === "development" && (
            <pre className="not-prose mb-4 overflow-auto rounded bg-black/5 p-3 text-xs">
              {JSON.stringify(post?.content, null, 2)}
            </pre>
          )} */}

          <RichText data={post.content} />
        </article>
      </main>

      {/* --- Footer CTA --- */}
      <footer className="bg-slate-50 py-16 px-6 border-t border-slate-100">
        <div className="max-w-3xl mx-auto text-center">
          <h4 className="text-2xl font-bold mb-4">Deep dives, delivered.</h4>
          <p className="text-slate-500 mb-8">
            Join engineers receiving our monthly insights.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Work email"
              className="flex-1 px-4 py-3 rounded-lg border border-slate-200 focus:outline-none"
            />
            <button className="px-6 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-black transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProfessionalBlog;

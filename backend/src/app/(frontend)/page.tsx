import { headers as getHeaders } from 'next/headers.js'
import Image from 'next/image'
import { getPayload } from 'payload'
import React from 'react'
import { fileURLToPath } from 'url'

import config from '@/payload.config'
import RichText from '@/components/RichText'
import './styles.css'

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  // Fetch published blogs
  const blogs = await payload.find({
    collection: 'blogs',
    where: {
      isPublished: { equals: true },
    },
    limit: 10,
    sort: '-createdAt',
  })

  const fileURL = `vscode://file/${fileURLToPath(import.meta.url)}`

  return (
    <div className="home">
      <div className="content">
        <picture>
          <source srcSet="https://vvspltech.com/assets/logo.svg" />
          <Image
            alt="Payload Logo"
            height={65}
            src="https://vvspltech.com/assets/logo.svg"
            width={65}
          />
        </picture>
        {!user && <h1>Welcome to your new project.</h1>}
        {user && <h1>Welcome back, {user.email}</h1>}
        <div className="links">
          <a
            className="admin"
            href={payloadConfig.routes.admin}
            rel="noopener noreferrer"
            target="_blank"
          >
            Go to admin panel
          </a>
          <a
            className="docs"
            href="https://payloadcms.com/docs"
            rel="noopener noreferrer"
            target="_blank"
          >
            Documentation
          </a>
        </div>
      </div>

      {/* Blog Posts Section */}
      {blogs.docs.length > 0 && (
        <section className="blog-section">
          <h2 className="text-3xl font-bold mb-6 mt-8">Latest Blogs</h2>
          <div className="blogs-grid">
            {blogs.docs.map((post) => (
              <article key={post.id} className="blog-card prose max-w-none">
                {post.featuredImage &&
                  typeof post.featuredImage === 'object' &&
                  'url' in post.featuredImage && (
                    <div className="blog-image mb-4">
                      <Image
                        alt={post.title as string}
                        height={200}
                        src={(post.featuredImage as { url: string }).url}
                        width={400}
                      />
                    </div>
                  )}
                <h1 className="text-2xl font-bold mb-2">{post.title as string}</h1>
                {post.excerpt && <p className="text-gray-600 mb-4">{post.excerpt as string}</p>}
                <div className="blog-content">
                  <RichText data={post.content as object} />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="footer">
        <p>Update this page by editing</p>
        <a className="codeLink" href={fileURL}>
          <code>app/(frontend)/page.tsx</code>
        </a>
      </div>
    </div>
  )
}

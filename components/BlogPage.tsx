import React, {useEffect, useState} from 'react'
import type {PortableTextBlock} from '@portabletext/react'
import type {BLOG_POST_QUERY_RESULT, BLOG_POSTS_QUERY_RESULT} from '../sanity.types'
import {sanityClient} from '../sanity/client'
import {urlFor} from '../sanity/image'
import {BLOG_POST_QUERY, BLOG_POSTS_QUERY} from '../sanity/queries'
import ArticleContent from './ArticleContent'
import Navbar from './Navbar'
import SiteFooter from './SiteFooter'

type BlogPageProps = {slug?: string}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {month: 'long', day: 'numeric', year: 'numeric'}).format(new Date(value))
}

const BlogPage: React.FC<BlogPageProps> = ({slug}) => {
  const [posts, setPosts] = useState<BLOG_POSTS_QUERY_RESULT>([])
  const [post, setPost] = useState<BLOG_POST_QUERY_RESULT>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setLoading(true)
    setError(false)
    const request = slug
      ? sanityClient.fetch(BLOG_POST_QUERY, {slug}).then((result) => setPost(result))
      : sanityClient.fetch(BLOG_POSTS_QUERY).then((result) => setPosts(result))

    request.catch(() => setError(true)).finally(() => setLoading(false))
  }, [slug])

  useEffect(() => {
    document.title = post?.title ? `${post.title} | BJ McKay` : 'Blog | BJ McKay'
  }, [post])

  return (
    <div className="min-h-screen bg-arsenal selection:bg-exodus selection:text-white">
      <Navbar />
      <main className="pt-40 pb-24 min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-6">
          {loading && <p className="text-slate-400" role="status">Loading blog…</p>}
          {error && <p className="text-slate-400">The blog is temporarily unavailable. Please try again soon.</p>}

          {!loading && !error && slug && !post && (
            <div className="max-w-2xl">
              <h1 className="text-5xl text-white mb-6">Article not found</h1>
              <a href="/blog" className="text-brandBlue font-bold">Return to the blog</a>
            </div>
          )}

          {!loading && !error && post && (
            <article className="max-w-4xl mx-auto">
              <a href="/blog" className="inline-block text-sm font-bold text-slate-300 hover:text-white mb-10">← All articles</a>
              <span className="block text-brandBlue text-xs font-bold uppercase tracking-[0.25em]">{post.category}</span>
              <h1 className="text-4xl md:text-6xl text-white mt-4 mb-5">{post.title}</h1>
              <p className="text-slate-400 mb-10">{post.authorName} · {formatDate(post.publishedAt)}</p>
              {post.mainImage?.asset && <img src={urlFor(post.mainImage).width(1400).height(780).fit('crop').auto('format').url()} alt={post.mainImage.alt || ''} className="w-full rounded-3xl mb-12" />}
              {Array.isArray(post.body) && <ArticleContent value={post.body as PortableTextBlock[]} />}
            </article>
          )}

          {!loading && !error && !slug && (
            <>
              <div className="max-w-3xl mb-14">
                <span className="text-brandBlue text-xs font-bold uppercase tracking-[0.3em]">Ideas in practice</span>
                <h1 className="text-5xl md:text-6xl text-white mt-4 mb-5">The Aware Man Blog</h1>
                <p className="text-slate-400 text-lg leading-relaxed">Practical reflections on leadership, culture, faith, and becoming fully integrated.</p>
              </div>
              {posts.length === 0 ? (
                <p className="text-slate-400">The first article is coming soon.</p>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {posts.map((item) => (
                    <article key={item._id} className="bg-white/[0.03] rounded-2xl border border-white/5 overflow-hidden flex flex-col">
                      {item.mainImage?.asset && <img src={urlFor(item.mainImage).width(800).height(480).fit('crop').auto('format').url()} alt={item.mainImage.alt || ''} className="w-full aspect-[5/3] object-cover" loading="lazy" />}
                      <div className="p-7 flex flex-col flex-1">
                        <span className="text-brandBlue text-xs font-bold uppercase tracking-widest">{item.category}</span>
                        <h2 className="font-serif text-2xl text-white mt-3 mb-3"><a href={`/blog/${item.slug}`} className="hover:text-brandBlue">{item.title}</a></h2>
                        <p className="text-slate-400 leading-relaxed mb-6 flex-1">{item.excerpt}</p>
                        <div className="text-xs text-slate-500 mb-5">{item.authorName} · {formatDate(item.publishedAt)}</div>
                        <a href={`/blog/${item.slug}`} className="text-sm font-bold text-white hover:text-brandBlue">Read article →</a>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

export default BlogPage

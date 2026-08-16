import React, {useEffect, useState} from 'react'
import type {INSIGHTS_VIDEOS_QUERY_RESULT, LANDING_POSTS_QUERY_RESULT} from '../sanity.types'
import {sanityClient} from '../sanity/client'
import {urlFor} from '../sanity/image'
import {INSIGHTS_VIDEOS_QUERY, LANDING_POSTS_QUERY} from '../sanity/queries'

function youtubeId(url: string) {
  try {
    const parsed = new URL(url)
    if (parsed.hostname.replace(/^www\./, '') === 'youtu.be') {
      return parsed.pathname.split('/').filter(Boolean)[0] || null
    }
    if (parsed.pathname.startsWith('/shorts/') || parsed.pathname.startsWith('/embed/')) {
      return parsed.pathname.split('/')[2] || null
    }
    return parsed.searchParams.get('v')
  } catch {
    return null
  }
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {month: 'long', day: 'numeric', year: 'numeric'}).format(new Date(value))
}

const Insights: React.FC = () => {
  const [posts, setPosts] = useState<LANDING_POSTS_QUERY_RESULT>([])
  const [videos, setVideos] = useState<INSIGHTS_VIDEOS_QUERY_RESULT>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    Promise.all([
      sanityClient.fetch(LANDING_POSTS_QUERY),
      sanityClient.fetch(INSIGHTS_VIDEOS_QUERY),
    ])
      .then(([postResults, videoResults]) => {
        if (!active) return
        setPosts(postResults)
        setVideos(videoResults)
      })
      .catch(() => { if (active) setError(true) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return (
    <section id="insights" className="py-24 bg-arsenal border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-14">
          <span className="text-brandBlue text-xs font-bold uppercase tracking-[0.3em]">Ideas in practice</span>
          <h2 className="text-4xl md:text-5xl text-white mt-4 mb-5">Latest from the Blog</h2>
          <p className="text-slate-400 text-lg leading-relaxed">Practical reflections on leadership, culture, faith, and the work of becoming fully integrated.</p>
        </div>

        {loading && <p className="text-slate-400" role="status">Loading articles…</p>}
        {error && <p className="text-slate-400" role="status">The latest articles are temporarily unavailable.</p>}
        {!loading && !error && posts.length === 0 && <p className="text-slate-400">The first article is coming soon.</p>}

        {!loading && !error && posts.length > 0 && (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article key={post._id} className="bg-white/[0.03] rounded-2xl border border-white/5 overflow-hidden flex flex-col">
                  {post.mainImage?.asset && <img src={urlFor(post.mainImage).width(800).height(480).fit('crop').auto('format').url()} alt={post.mainImage.alt || ''} className="w-full aspect-[5/3] object-cover" loading="lazy" />}
                  <div className="p-7 flex flex-col flex-1">
                    <span className="text-brandBlue text-xs font-bold uppercase tracking-widest">{post.category}</span>
                    <h3 className="font-serif text-2xl text-white mt-3 mb-3"><a href={`/blog/${post.slug}`} className="hover:text-brandBlue">{post.title}</a></h3>
                    <p className="text-slate-400 leading-relaxed mb-6 flex-1">{post.excerpt}</p>
                    <div className="text-xs text-slate-500 mb-5">{post.authorName} · {formatDate(post.publishedAt)}</div>
                    <a href={`/blog/${post.slug}`} className="text-sm font-bold text-white hover:text-brandBlue">Read article →</a>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10">
              <a href="/blog" className="inline-flex items-center bg-exodus hover:bg-white hover:text-arsenal text-white px-7 py-3 rounded-full text-sm font-bold transition-all">View all articles →</a>
            </div>
          </>
        )}

        {!loading && !error && videos.length > 0 && (
          <div className="mt-20">
            <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-white/40 mb-8">Latest videos</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {videos.map((video) => {
                const id = youtubeId(video.youtubeUrl)
                return (
                  <article key={video._id} className="bg-white/[0.03] rounded-2xl border border-white/5 overflow-hidden">
                    {id && <iframe className="w-full aspect-video" src={`https://www.youtube-nocookie.com/embed/${id}`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />}
                    <div className="p-7">
                      <span className="text-brandBlue text-xs font-bold uppercase tracking-widest">{video.category}</span>
                      <h4 className="font-serif text-2xl text-white mt-3 mb-3">{video.title}</h4>
                      <p className="text-slate-400 leading-relaxed mb-5">{video.description}</p>
                      <a className="text-sm font-bold text-white hover:text-brandBlue" href={video.youtubeUrl} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Insights

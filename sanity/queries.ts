import {defineQuery} from 'groq'

export const LANDING_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)]
  | order(publishedAt desc, _id asc)[0...3] {
    _id, title, "slug": slug.current, excerpt, publishedAt, authorName,
    category, mainImage
  }
`)

export const BLOG_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)]
  | order(publishedAt desc, _id asc) {
    _id, title, "slug": slug.current, excerpt, publishedAt, authorName,
    category, mainImage
  }
`)

export const BLOG_POST_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id, title, "slug": slug.current, excerpt, publishedAt, authorName,
    category, mainImage, body
  }
`)

export const INSIGHTS_VIDEOS_QUERY = defineQuery(`
  *[_type == "video" && defined(youtubeUrl)] | order(publishedAt desc) {
    _id, title, youtubeUrl, description, publishedAt, category, thumbnail
  }
`)

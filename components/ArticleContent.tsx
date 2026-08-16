import React from 'react'
import {PortableText, type PortableTextBlock, type PortableTextComponents} from '@portabletext/react'
import {urlFor} from '../sanity/image'

type ArticleImage = {
  _type?: 'image'
  asset?: {_type?: 'reference'; _ref: string}
  crop?: {top: number; bottom: number; left: number; right: number}
  hotspot?: {x: number; y: number; height: number; width: number}
  alt?: string
  caption?: string
}

const components: PortableTextComponents = {
  block: {
    h2: ({children}) => <h2 className="text-3xl text-white mt-10 mb-4">{children}</h2>,
    h3: ({children}) => <h3 className="text-2xl text-white mt-8 mb-3">{children}</h3>,
    normal: ({children}) => <p className="text-slate-300 leading-8 mb-5">{children}</p>,
    blockquote: ({children}) => <blockquote className="border-l-4 border-exodus pl-6 my-8 text-xl italic text-slate-200">{children}</blockquote>,
  },
  list: {
    bullet: ({children}) => <ul className="list-disc pl-6 mb-6 text-slate-300 space-y-2">{children}</ul>,
    number: ({children}) => <ol className="list-decimal pl-6 mb-6 text-slate-300 space-y-2">{children}</ol>,
  },
  marks: {
    link: ({children, value}) => {
      const href = typeof value?.href === 'string' ? value.href : '#'
      const newTab = value?.openInNewTab !== false
      return <a className="text-brandBlue underline underline-offset-4 hover:text-white" href={href} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined}>{children}</a>
    },
  },
  types: {
    image: ({value}) => {
      const image = value as ArticleImage
      if (!image.asset) return null
      return (
        <figure className="my-10">
          <img src={urlFor(image).width(1200).fit('max').auto('format').url()} alt={image.alt || ''} className="w-full rounded-2xl" loading="lazy" />
          {image.caption && <figcaption className="text-sm text-slate-500 mt-3">{image.caption}</figcaption>}
        </figure>
      )
    },
  },
}

const ArticleContent = ({value}: {value: PortableTextBlock[]}) => (
  <PortableText value={value} components={components} />
)

export default ArticleContent

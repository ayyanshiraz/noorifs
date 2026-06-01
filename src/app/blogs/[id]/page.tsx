import { Metadata } from "next"
import BlogDetailClient from "../../../components/BlogDetailClient"

const getPostMetadata = (id: string) => {
  const posts = [
    {
      id: 1,
      title: `Omans Islamic Banking Growth to Continue Despite Pandemic`,
      desc: `Oman s Islamic banking sector growth is likely to continue apace following strong momentum in 2020 despite the pandemic and lower oil prices.`,
      image: `/blogs/b1.webp`
    },
    {
      id: 2,
      title: `Pakistan reports 30 percent growth in Islamic banking assets`,
      desc: `Pakistan has recorded a 30 percent growth in Islamic banking assets during the 2020 fiscal year. This represents the highest increase in assets in a single year since 2012.`,
      image: `/blogs/b2.webp`
    },
    {
      id: 3,
      title: `AAOIFI and IFSB collaborating on Shariah governance standard`,
      desc: `Islamic finance industry infrastructure bodies AAOIFI and IFSB are working together to develop a standard on Shariah governance intended to apply to the whole Islamic banking and finance industry.`,
      image: `/blogs/b3.webp`
    },
    {
      id: 4,
      title: `Turkey to become attractive center for Islamic finance`,
      desc: `Turkey is positioned to become an attractive global center for interest-free Islamic finance following the unveiling of a new economic reform package.`,
      image: `/blogs/b4.webp`
    }
  ]
  return posts.find((p) => p.id === parseInt(id))
}

// The params must be typed as a Promise and awaited
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params
  const post = getPostMetadata(resolvedParams.id)

  if (!post) {
    return {
      title: `Article Not Found | Noor IFS`
    }
  }

  return {
    title: `${post.title} | Noor IFS Blog`,
    description: post.desc,
    keywords: [
      post.title,
      `Islamic Finance Insights`,
      `Noor IFS Industry News`,
      `Shariah Compliance`,
      `Global Islamic Banking`
    ],
    alternates: {
      canonical: `/blogs/${resolvedParams.id}`,
    },
    openGraph: {
      title: post.title,
      description: post.desc,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: `${post.title} - Islamic Finance Article`,
        }
      ],
      type: `article`,
    }
  }
}

export default function BlogDetailPage() {
  return <BlogDetailClient />
}
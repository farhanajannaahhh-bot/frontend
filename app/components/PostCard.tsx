import Link from 'next/link'

interface Props {
  title: string
  slug: string
  excerpt: string
  authorUsername: string
  createdAt: string
}

export default function PostCard({ title, slug, excerpt, authorUsername, createdAt }: Props) {
  const date = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <article className="border border-gray-200 rounded-lg p-6 hover:border-[#209dd7] transition-colors">
      <Link href={`/posts/${slug}`}>
        <h2 className="text-xl font-bold text-[#032147] hover:text-[#209dd7] mb-2">{title}</h2>
      </Link>
      <p className="text-[#888888] text-sm mb-4 leading-relaxed">{excerpt}</p>
      <div className="flex items-center gap-2 text-xs text-[#888888]">
        <Link href={`/authors/${authorUsername}`} className="text-[#209dd7] hover:underline font-medium">
          {authorUsername}
        </Link>
        <span>·</span>
        <span>{date}</span>
      </div>
    </article>
  )
}

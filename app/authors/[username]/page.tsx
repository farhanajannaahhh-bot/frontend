import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import PostCard from '@/app/components/PostCard'

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

function initials(username: string): string {
  return username.slice(0, 2).toUpperCase()
}

export default async function AuthorPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params
  const supabase = await createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, username, bio, avatar_url, created_at')
    .eq('username', username)
    .single()

  if (!profile) notFound()

  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, content, created_at')
    .eq('author_id', profile.id)
    .eq('published', true)
    .order('created_at', { ascending: false })

  const joinDate = new Date(profile.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  })

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-start gap-5 mb-10 pb-8 border-b border-gray-200">
        {profile.avatar_url ? (
          <img
            src={profile.avatar_url}
            alt={profile.username}
            className="w-16 h-16 rounded-full object-cover border border-gray-200"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-[#209dd7] flex items-center justify-center text-white text-xl font-bold">
            {initials(profile.username)}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold text-[#032147]">{profile.username}</h1>
          {profile.bio && <p className="text-[#888888] mt-1 text-sm">{profile.bio}</p>}
          <p className="text-xs text-[#888888] mt-2">Member since {joinDate}</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-[#032147] mb-5">Posts by {profile.username}</h2>
      {!posts || posts.length === 0 ? (
        <p className="text-[#888888]">No published posts yet.</p>
      ) : (
        <div className="flex flex-col gap-5">
          {posts.map((post) => {
            const plainText = stripHtml(post.content)
            const excerpt = plainText.slice(0, 150) + (plainText.length > 150 ? '...' : '')
            return (
              <PostCard
                key={post.id}
                title={post.title}
                slug={post.slug}
                excerpt={excerpt}
                authorUsername={profile.username}
                createdAt={post.created_at}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

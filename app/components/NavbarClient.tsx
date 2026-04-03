'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/browser'
import { LogOut, PenSquare, User } from 'lucide-react'

interface Props {
  user: { email: string; id: string } | null
  username: string | null
}

export default function NavbarClient({ user, username }: Props) {
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <div className="flex items-center gap-4">
      {user ? (
        <>
          <Link
            href="/editor"
            className="flex items-center gap-1 text-sm font-medium text-[#753991] hover:opacity-80"
          >
            <PenSquare size={16} />
            New Post
          </Link>
          <Link
            href="/profile"
            className="flex items-center gap-1 text-sm text-[#888888] hover:text-[#032147]"
          >
            <User size={16} />
            {username ?? user.email}
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-sm text-[#888888] hover:text-[#032147]"
          >
            <LogOut size={16} />
            Log out
          </button>
        </>
      ) : (
        <>
          <Link
            href="/login"
            className="text-sm text-[#888888] hover:text-[#032147]"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="text-sm bg-[#753991] text-white px-4 py-1.5 rounded-md hover:opacity-90"
          >
            Sign up
          </Link>
        </>
      )}
    </div>
  )
}

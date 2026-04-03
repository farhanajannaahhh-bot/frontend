import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import NavbarClient from '@/app/components/NavbarClient'

vi.mock('next/link', () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}))

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}))

vi.mock('@/lib/supabase/browser', () => ({
  createClient: () => ({
    auth: { signOut: vi.fn().mockResolvedValue({}) },
  }),
}))

describe('NavbarClient', () => {
  it('shows login and signup links when logged out', () => {
    render(<NavbarClient user={null} username={null} />)
    expect(screen.getByRole('link', { name: /log in/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /sign up/i })).toBeInTheDocument()
  })

  it('does not show logout button when logged out', () => {
    render(<NavbarClient user={null} username={null} />)
    expect(screen.queryByRole('button', { name: /log out/i })).not.toBeInTheDocument()
  })

  it('shows username and logout when logged in', () => {
    render(
      <NavbarClient
        user={{ email: 'test@example.com', id: 'uid-1' }}
        username="testuser"
      />
    )
    expect(screen.getByText('testuser')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /log out/i })).toBeInTheDocument()
  })

  it('shows new post link when logged in', () => {
    render(
      <NavbarClient
        user={{ email: 'test@example.com', id: 'uid-1' }}
        username="testuser"
      />
    )
    expect(screen.getByRole('link', { name: /new post/i })).toHaveAttribute('href', '/editor')
  })

  it('falls back to email if username is null', () => {
    render(
      <NavbarClient
        user={{ email: 'test@example.com', id: 'uid-1' }}
        username={null}
      />
    )
    expect(screen.getByText('test@example.com')).toBeInTheDocument()
  })
})

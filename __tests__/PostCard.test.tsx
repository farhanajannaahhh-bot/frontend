import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PostCard from '@/app/components/PostCard'

// next/link needs a router context — mock it
vi.mock('next/link', () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}))

const baseProps = {
  title: 'My First Post',
  slug: 'my-first-post',
  excerpt: 'This is a short excerpt of the post content.',
  authorUsername: 'johndoe',
  createdAt: '2024-01-15T00:00:00Z',
}

describe('PostCard', () => {
  it('renders the post title', () => {
    render(<PostCard {...baseProps} />)
    expect(screen.getByText('My First Post')).toBeInTheDocument()
  })

  it('renders the excerpt', () => {
    render(<PostCard {...baseProps} />)
    expect(screen.getByText(baseProps.excerpt)).toBeInTheDocument()
  })

  it('renders the author username', () => {
    render(<PostCard {...baseProps} />)
    expect(screen.getByText('johndoe')).toBeInTheDocument()
  })

  it('links title to the post page', () => {
    render(<PostCard {...baseProps} />)
    const titleLink = screen.getByRole('link', { name: 'My First Post' })
    expect(titleLink).toHaveAttribute('href', '/posts/my-first-post')
  })

  it('links author to the author profile page', () => {
    render(<PostCard {...baseProps} />)
    const authorLink = screen.getByRole('link', { name: 'johndoe' })
    expect(authorLink).toHaveAttribute('href', '/authors/johndoe')
  })

  it('renders a formatted date', () => {
    render(<PostCard {...baseProps} />)
    expect(screen.getByText('January 15, 2024')).toBeInTheDocument()
  })
})

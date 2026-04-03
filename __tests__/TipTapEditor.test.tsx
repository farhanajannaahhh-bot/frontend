import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import TipTapEditor from '@/app/components/TipTapEditor'

// TipTap uses browser APIs not available in jsdom — we only test that the toolbar renders
describe('TipTapEditor', () => {
  it('renders the toolbar bold button', () => {
    render(<TipTapEditor content="" onChange={vi.fn()} />)
    expect(screen.getByTitle('Bold')).toBeInTheDocument()
  })

  it('renders the toolbar italic button', () => {
    render(<TipTapEditor content="" onChange={vi.fn()} />)
    expect(screen.getByTitle('Italic')).toBeInTheDocument()
  })

  it('renders the toolbar underline button', () => {
    render(<TipTapEditor content="" onChange={vi.fn()} />)
    expect(screen.getByTitle('Underline')).toBeInTheDocument()
  })

  it('renders heading buttons H1, H2, H3', () => {
    render(<TipTapEditor content="" onChange={vi.fn()} />)
    expect(screen.getByTitle('H1')).toBeInTheDocument()
    expect(screen.getByTitle('H2')).toBeInTheDocument()
    expect(screen.getByTitle('H3')).toBeInTheDocument()
  })

  it('renders list buttons', () => {
    render(<TipTapEditor content="" onChange={vi.fn()} />)
    expect(screen.getByTitle('Bullet list')).toBeInTheDocument()
    expect(screen.getByTitle('Ordered list')).toBeInTheDocument()
  })

  it('renders blockquote and link buttons', () => {
    render(<TipTapEditor content="" onChange={vi.fn()} />)
    expect(screen.getByTitle('Blockquote')).toBeInTheDocument()
    expect(screen.getByTitle('Link')).toBeInTheDocument()
  })

  it('renders undo and redo buttons', () => {
    render(<TipTapEditor content="" onChange={vi.fn()} />)
    expect(screen.getByTitle('Undo')).toBeInTheDocument()
    expect(screen.getByTitle('Redo')).toBeInTheDocument()
  })
})

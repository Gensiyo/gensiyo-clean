// test/MirrorIndex.test.tsx
import { render, screen } from '@testing-library/react'
import MirrorIndex from '@/pages/mirror'
jest.mock('next/image', () => require('./__mocks__/NextImageMock').default)

describe('Mirror index', () => {
  it('renders hero title and CTA', () => {
    render(<MirrorIndex />)
    expect(screen.getByRole('heading', { name: /gen-cog mirror/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /start|开始|start awareness/i })).toBeInTheDocument()
  })
})


import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('virtual:pwa-register', () => ({ registerSW: vi.fn() }))

import App from '../App'

describe('Starter Quest campaign flow', () => {
  beforeEach(() => localStorage.clear())

  it('starts the greetings scene and gives keyboard-visible drill feedback', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /start quest/i }))
    expect(screen.getByRole('heading', { name: /say hello like a local/i })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /start arcade drill/i }))
    expect(screen.getByRole('heading', { name: /hear it\.\s*pick it/i })).toHaveFocus()

    fireEvent.click(screen.getByRole('button', { name: /^hola, ¿cómo estás\?$/i }))
    expect(screen.getByRole('button', { name: /check answer/i })).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }))
    expect(screen.getByText(/correct!/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /^continue$/i }))
    expect(screen.getByText(/greetings · match it · 2 \/ 3/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^mucho gusto\.$/i })).toBeEnabled()
    expect(screen.getByRole('button', { name: /check answer/i })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: /^mucho gusto\.$/i }))
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }))
    fireEvent.click(screen.getByRole('button', { name: /^continue$/i }))
    fireEvent.click(screen.getByRole('button', { name: /^buenos días\.$/i }))
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }))
    fireEvent.click(screen.getByRole('button', { name: /^continue$/i }))
    fireEvent.click(screen.getByRole('button', { name: /i said it from memory/i }))
    fireEvent.click(screen.getByRole('button', { name: /next mission/i }))
    fireEvent.click(screen.getByRole('button', { name: /start arcade drill/i }))

    expect(screen.getByText(/cafe · listen & pick · 1 \/ 3/i)).toBeInTheDocument()
  })
})

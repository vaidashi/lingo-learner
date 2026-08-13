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
    expect(screen.getByRole('heading', { name: /say it from memory/i })).toHaveFocus()
    fireEvent.click(screen.getByRole('button', { name: /i said it from memory/i }))
    expect(screen.getByRole('heading', { name: /you spoke\s+spanish/i })).toBeInTheDocument()
  })
})

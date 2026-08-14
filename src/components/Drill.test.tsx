import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { findPhrase, scenes, phrases } from '../data/curriculum'
import { Drill } from './Drill'

it('accepts the phrase assembly in its authored order', () => {
  render(<Drill scene={scenes[2]} phrase={findPhrase('phrase.donde_bano')!} alternatives={phrases} questionNumber={1} questionTotal={3} onComplete={vi.fn()} onBack={vi.fn()} />)

  for (const word of ['¿Dónde', 'está', 'el', 'baño?']) fireEvent.click(screen.getByRole('button', { name: word }))
  fireEvent.click(screen.getByRole('button', { name: /check answer/i }))

  expect(screen.getByText(/correct! you understood it/i)).toBeInTheDocument()
})

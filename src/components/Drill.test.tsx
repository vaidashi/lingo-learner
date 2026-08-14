import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { findPhrase, scenes, phrases } from '../data/curriculum'
import { Drill } from './Drill'

afterEach(cleanup)

it('accepts the phrase assembly in its authored order', () => {
  render(<Drill scene={scenes[2]} phrase={findPhrase('phrase.donde_bano')!} alternatives={phrases} questionNumber={1} questionTotal={3} onComplete={vi.fn()} onBack={vi.fn()} />)

  for (const word of ['¿Dónde', 'está', 'el', 'baño?']) fireEvent.click(screen.getByRole('button', { name: word }))
  fireEvent.click(screen.getByRole('button', { name: /check answer/i }))

  expect(screen.getByText(/correct! you understood it/i)).toBeInTheDocument()
})

it('uses nearby scene phrases as listening choices', () => {
  render(<Drill scene={scenes[1]} phrase={findPhrase('phrase.un_cafe')!} alternatives={phrases} questionNumber={1} questionTotal={3} onComplete={vi.fn()} onBack={vi.fn()} />)

  expect(screen.getByRole('button', { name: /^water, please\.$/i })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^hello, how are you\?$/i })).not.toBeInTheDocument()
})

it('lets a learner undo an assembly choice before checking', () => {
  render(<Drill scene={scenes[2]} phrase={findPhrase('phrase.donde_bano')!} alternatives={phrases} questionNumber={1} questionTotal={3} onComplete={vi.fn()} onBack={vi.fn()} />)

  fireEvent.click(screen.getByRole('button', { name: 'baño?' }))
  fireEvent.click(screen.getByRole('button', { name: /undo last word/i }))

  expect(screen.getByRole('button', { name: 'baño?' })).toBeEnabled()
})

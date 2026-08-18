import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { allMissions } from '../data/campaign'
import { createInitialProgress } from '../lib/progress'

vi.mock('virtual:pwa-register', () => ({ registerSW: vi.fn() }))

import App from '../App'

describe('Starter Quest campaign flow', () => {
  beforeEach(() => { cleanup(); localStorage.clear() })

  it('starts a mission, keeps answers selectable, and gives clear feedback', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /say hello like a local/i }))
    expect(screen.getByRole('heading', { name: /say hello like a local/i })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /start mission/i }))
    expect(screen.getByRole('heading', { name: /choose your\s+spanish/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /check answer/i })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: /^hola\.$/i }))
    expect(screen.getByRole('button', { name: /check answer/i })).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }))
    expect(screen.getByText(/correct!/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /^continue$/i }))
    expect(screen.getByText(/listen\. pick\./i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /check answer/i })).toBeDisabled()
  })

  it('does not require a checkpoint before opening the next chapter', () => {
    const progress = createInitialProgress()
    progress.completedMissionIds = allMissions.slice(0, 8).map((mission) => mission.id)
    progress.currentMissionId = 'stay-navigate.1'
    localStorage.setItem('level-1-progress-v2', JSON.stringify(progress))

    render(<App />)
    expect(screen.getByRole('button', { name: /check into your stay/i })).toBeEnabled()
    expect(screen.getAllByRole('button', { name: /mixed checkpoint/i }).some((button) => !button.hasAttribute('disabled'))).toBe(true)
  })

  it('uses answer choices from the source mission for an adaptive review', () => {
    const progress = createInitialProgress()
    progress.completedMissionIds = ['starter.1', 'starter.2']
    progress.currentMissionId = 'starter.3'
    progress.reviewObligations = [{ itemId: 'starter.2.item.1', createdFor: 'starter.2', dueBy: 2, variantsSeen: ['match'] }]
    progress.sessions = { 'starter.3': { missionId: 'starter.3', cursor: 8 } }
    localStorage.setItem('level-1-progress-v2', JSON.stringify(progress))

    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /find your way/i }))
    fireEvent.click(screen.getByRole('button', { name: /start mission/i }))

    expect(screen.getByText(/adaptive review/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'A coffee, please.' })).toBeInTheDocument()
  })
})

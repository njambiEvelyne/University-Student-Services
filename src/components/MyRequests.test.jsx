import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import MyRequests from './MyRequests'

describe('MyRequests feedback summary', () => {
  it('shows the average and count of saved feedback', () => {
    render(
      <MemoryRouter>
        <MyRequests
          requests={[
            { id: 'feedback-1', type: 'feedback', rating: 5 },
            { id: 'feedback-2', type: 'feedback', rating: 4 },
            { id: 'ict-1', type: 'ict' },
          ]}
          onClearRequests={() => {}}
        />
      </MemoryRouter>,
    )

    expect(screen.getByText('2 ratings submitted')).toBeInTheDocument()
    expect(screen.getByText('4.5 / 5')).toBeInTheDocument()
  })

  it('hides the summary when no feedback exists', () => {
    render(
      <MemoryRouter>
        <MyRequests requests={[]} onClearRequests={() => {}} />
      </MemoryRouter>,
    )

    expect(
      screen.queryByRole('region', { name: 'Feedback summary' }),
    ).not.toBeInTheDocument()
  })
})

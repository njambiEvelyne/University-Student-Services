import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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

    expect(
      screen.getByRole('region', { name: 'Feedback summary' }),
    ).toHaveTextContent(/2\s+ratings submitted/)
    expect(screen.getByText('4.5 / 5')).toBeInTheDocument()
  })

  describe('MyRequests filters', () => {
    it('searches ticket references and filters ICT requests by priority', async () => {
      const user = userEvent.setup()

      render(
        <MemoryRouter>
          <MyRequests
            requests={[
              {
                id: 'ict-1001',
                type: 'ict',
                categoryLabel: 'ICT Support',
                title: 'ICT-1001 — LMS',
                status: 'Pending',
                details: [{ label: 'Priority', value: 'High' }],
              },
              {
                id: 'ict-1002',
                type: 'ict',
                categoryLabel: 'ICT Support',
                title: 'ICT-1002 — Email',
                status: 'Pending',
                details: [{ label: 'Priority', value: 'Low' }],
              },
            ]}
            onClearRequests={() => {}}
          />
        </MemoryRouter>,
      )

      await user.type(screen.getByRole('searchbox', { name: 'Search requests' }), 'ICT-1001')
      expect(screen.getByRole('heading', { name: 'ICT-1001 — LMS' })).toBeInTheDocument()
      expect(screen.queryByRole('heading', { name: 'ICT-1002 — Email' })).not.toBeInTheDocument()

      await user.clear(screen.getByRole('searchbox', { name: 'Search requests' }))
      await user.click(screen.getByRole('tab', { name: 'ICT Support' }))
      await user.selectOptions(screen.getByLabelText('Priority'), 'Low')

      expect(screen.getByRole('heading', { name: 'ICT-1002 — Email' })).toBeInTheDocument()
      expect(screen.queryByRole('heading', { name: 'ICT-1001 — LMS' })).not.toBeInTheDocument()
    })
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

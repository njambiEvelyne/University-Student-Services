import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ServiceFeedback from './ServiceFeedback'

describe('ServiceFeedback', () => {
  it('requires a satisfaction rating, tracks character count, and supports anonymous mode', async () => {
    const user = userEvent.setup()
    const onRecordRequest = vi.fn()

    render(<ServiceFeedback onRecordRequest={onRecordRequest} />)

    await user.selectOptions(
      screen.getByLabelText('Service Category'),
      'Library Services',
    )
    await user.click(screen.getByRole('button', { name: 'Submit Feedback' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please select a satisfaction rating.',
    )

    await user.click(screen.getByLabelText('5'))
    await user.type(screen.getByLabelText('Feedback Comments'), 'Very helpful staff')
    expect(screen.getByText('18/500 characters')).toBeInTheDocument()

    await user.click(screen.getByLabelText('Submit feedback anonymously'))
    await user.click(screen.getByRole('button', { name: 'Submit Feedback' }))

    expect(screen.getByText('Feedback Summary')).toBeInTheDocument()
    expect(screen.getByText('5 out of 5')).toBeInTheDocument()
    expect(screen.getByText('Anonymous')).toBeInTheDocument()
    expect(onRecordRequest).toHaveBeenCalledTimes(1)
  })
})

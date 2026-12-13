import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ICTSupport from './ICTSupport'

describe('ICTSupport', () => {
  it('validates email and generates a pending support ticket', async () => {
    const user = userEvent.setup()
    const onRecordRequest = vi.fn()

    render(<ICTSupport onRecordRequest={onRecordRequest} />)

    await user.type(screen.getByLabelText('Student Email'), 'invalid-email')
    await user.selectOptions(screen.getByLabelText('Problem Category'), 'LMS')
    await user.selectOptions(screen.getByLabelText('Priority Level'), 'High')
    await user.type(
      screen.getByLabelText('Problem Description'),
      'Cannot access lecture notes',
    )
    await user.click(screen.getByRole('button', { name: 'Submit Support Request' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a valid student email address.',
    )

    await user.clear(screen.getByLabelText('Student Email'))
    await user.type(screen.getByLabelText('Student Email'), 'student@kisii.ac.ke')
    await user.click(screen.getByRole('button', { name: 'Submit Support Request' }))

    expect(screen.getByText('Support Ticket Generated')).toBeInTheDocument()
    expect(screen.getByText(/ICT-\d+/)).toBeInTheDocument()
    expect(screen.getByText('Pending')).toBeInTheDocument()
    expect(onRecordRequest).toHaveBeenCalledTimes(1)
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import StudentRegistration from './StudentRegistration'

describe('StudentRegistration', () => {
  it('shows required field error when submitted empty', async () => {
    const user = userEvent.setup()
    render(<StudentRegistration />)

    await user.click(screen.getByRole('button', { name: 'Register Student' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please complete all the required fields.',
    )
  })

  it('rejects an invalid registration number and invalid email', async () => {
    const user = userEvent.setup()
    render(<StudentRegistration />)

    await user.type(screen.getByLabelText('Full Name'), 'Jane Mwangi')
    await user.type(screen.getByLabelText('Registration Number'), '12345')
    await user.type(screen.getByLabelText('Email Address'), 'jane@kisii.ac.ke')
    await user.selectOptions(screen.getByLabelText('Programme'), 'Computer Science')
    await user.selectOptions(screen.getByLabelText('Year of Study'), 'Year 2')
    await user.click(screen.getByRole('button', { name: 'Register Student' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a valid registration number',
    )

    await user.clear(screen.getByLabelText('Registration Number'))
    await user.type(screen.getByLabelText('Registration Number'), 'IN13/00123/23')
    await user.clear(screen.getByLabelText('Email Address'))
    await user.type(screen.getByLabelText('Email Address'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Register Student' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a valid email address.',
    )
  })

  it('submits valid registration, notifies callbacks, and resets', async () => {
    const user = userEvent.setup()
    const onProfileUpdate = vi.fn()
    const onRecordRequest = vi.fn()

    render(
      <StudentRegistration
        onProfileUpdate={onProfileUpdate}
        onRecordRequest={onRecordRequest}
      />,
    )

    await user.type(screen.getByLabelText('Full Name'), 'Jane Mwangi')
    await user.type(screen.getByLabelText('Registration Number'), 'in13/00123/23')
    await user.type(screen.getByLabelText('Email Address'), 'jane@kisii.ac.ke')
    await user.selectOptions(screen.getByLabelText('Programme'), 'Computer Science')
    await user.selectOptions(screen.getByLabelText('Year of Study'), 'Year 2')
    await user.click(screen.getByRole('button', { name: 'Register Student' }))

    expect(screen.getByText('Registration Summary')).toBeInTheDocument()
    expect(screen.getByText('IN13/00123/23')).toBeInTheDocument()
    expect(onProfileUpdate).toHaveBeenCalledWith({
      fullName: 'Jane Mwangi',
      registrationNumber: 'IN13/00123/23',
      email: 'jane@kisii.ac.ke',
    })
    expect(onRecordRequest).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: 'Confirm and Reset' }))
    expect(screen.getByLabelText('Full Name')).toHaveValue('')
  })
})

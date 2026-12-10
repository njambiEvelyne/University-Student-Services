import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import AppointmentBooking from './AppointmentBooking'

function getNextMatchingDay(targetDayOfWeek) {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  while (date.getDay() !== targetDayOfWeek) {
    date.setDate(date.getDate() + 1)
  }
  return date.toLocaleDateString('en-CA')
}

describe('AppointmentBooking', () => {
  it('rejects past dates and weekends and limits choices to department slots', async () => {
    const user = userEvent.setup()
    render(<AppointmentBooking />)

    await user.type(screen.getByLabelText('Registration Number'), 'IN13/00123/23')
    await user.selectOptions(screen.getByLabelText('Department'), 'Finance')
    await user.type(screen.getByLabelText('Appointment Date'), '2020-01-15')
    await user.selectOptions(screen.getByLabelText('Appointment Time'), '10:00')
    await user.type(
      screen.getByLabelText('Purpose of Appointment'),
      'Fee balance inquiry',
    )
    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please select today or a future date.',
    )

    const nextSaturday = getNextMatchingDay(6)
    await user.clear(screen.getByLabelText('Appointment Date'))
    await user.type(screen.getByLabelText('Appointment Date'), nextSaturday)
    await user.selectOptions(screen.getByLabelText('Appointment Time'), '10:00')
    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Appointments are available Monday to Friday only.',
    )

    const nextMonday = getNextMatchingDay(1)
    await user.clear(screen.getByLabelText('Appointment Date'))
    await user.type(screen.getByLabelText('Appointment Date'), nextMonday)
    expect(screen.getByRole('option', { name: '10:30' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: '18:30' })).not.toBeInTheDocument()
  })

  it('books a valid weekday appointment within office hours', async () => {
    const user = userEvent.setup()
    const onRecordRequest = vi.fn()
    const nextWednesday = getNextMatchingDay(3)

    render(<AppointmentBooking onRecordRequest={onRecordRequest} />)

    await user.type(screen.getByLabelText('Registration Number'), 'IN13/00123/23')
    await user.selectOptions(screen.getByLabelText('Department'), 'Academic Affairs')
    await user.type(screen.getByLabelText('Appointment Date'), nextWednesday)
    await user.selectOptions(screen.getByLabelText('Appointment Time'), '10:30')
    await user.type(
      screen.getByLabelText('Purpose of Appointment'),
      'Course unit verification',
    )
    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))

    expect(screen.getByText('Appointment Details')).toBeInTheDocument()
    expect(
      screen.getByText('Your appointment has been booked successfully!'),
    ).toBeInTheDocument()
    expect(onRecordRequest).toHaveBeenCalledTimes(1)
  })

  it('excludes a time already booked for the selected department and date', async () => {
    const user = userEvent.setup()
    const nextWednesday = getNextMatchingDay(3)

    render(
      <AppointmentBooking
        existingRequests={[
          {
            type: 'appointment',
            department: 'Academic Affairs',
            appointmentDate: nextWednesday,
            appointmentTime: '10:30',
          },
        ]}
      />,
    )

    await user.type(screen.getByLabelText('Registration Number'), 'IN13/00123/23')
    await user.selectOptions(
      screen.getByLabelText('Department'),
      'Academic Affairs',
    )
    await user.type(screen.getByLabelText('Appointment Date'), nextWednesday)

    expect(
      screen.queryByRole('option', { name: '10:30' }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('option', { name: '09:30' })).toBeInTheDocument()
  })
})

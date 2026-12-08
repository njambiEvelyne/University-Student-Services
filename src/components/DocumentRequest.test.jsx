import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import DocumentRequest from './DocumentRequest'

describe('DocumentRequest', () => {
  it('validates copy count and calculates total cost at KSh 200 per copy', async () => {
    const user = userEvent.setup()
    const onRecordRequest = vi.fn()

    render(<DocumentRequest onRecordRequest={onRecordRequest} />)

    await user.type(screen.getByLabelText('Registration Number'), 'IN13/00123/23')
    await user.click(screen.getByLabelText('Academic Transcript'))
    await user.clear(screen.getByLabelText('Number of Copies'))
    await user.type(screen.getByLabelText('Number of Copies'), '0')
    await user.selectOptions(
      screen.getByLabelText('Collection Method'),
      'Physical Collection',
    )
    await user.click(screen.getByRole('button', { name: 'Submit Document Request' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter at least one copy.',
    )

    await user.clear(screen.getByLabelText('Number of Copies'))
    await user.type(screen.getByLabelText('Number of Copies'), '3')
    await user.click(screen.getByRole('button', { name: 'Submit Document Request' }))

    expect(screen.getByText('Request Summary')).toBeInTheDocument()
    expect(screen.getByText('Total Cost: KSh 600')).toBeInTheDocument()
    expect(onRecordRequest).toHaveBeenCalledTimes(1)
  })
})

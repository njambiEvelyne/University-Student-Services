import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import DocumentRequest from './DocumentRequest'

describe('DocumentRequest', () => {
  it('validates copy count and uses document pricing and collection fees', async () => {
    const user = userEvent.setup()
    const onRecordRequest = vi.fn()

    render(<DocumentRequest onRecordRequest={onRecordRequest} />)

    await user.type(screen.getByLabelText('Registration Number'), 'IN13/00123/23')
    await user.click(screen.getByRole('radio', { name: /Academic Transcript/ }))
    await user.clear(screen.getByLabelText('Number of Copies'))
    await user.type(screen.getByLabelText('Number of Copies'), '0')
    await user.selectOptions(screen.getByLabelText('Collection Method'), 'Email')
    await user.click(screen.getByRole('button', { name: 'Submit Document Request' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter at least one copy.',
    )

    await user.clear(screen.getByLabelText('Number of Copies'))
    await user.type(screen.getByLabelText('Number of Copies'), '2')
    expect(screen.getByText(/Estimated total: KSh 1,050/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Submit Document Request' }))

    expect(screen.getByText('Request Summary')).toBeInTheDocument()
    expect(screen.getByText('Total Cost: KSh 1,050')).toBeInTheDocument()
    expect(onRecordRequest).toHaveBeenCalledTimes(1)
  })
})

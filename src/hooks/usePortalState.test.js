import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { usePortalState } from './usePortalState'
import * as storage from '../utils/storage'

describe('usePortalState', () => {
  beforeEach(() => {
    vi.spyOn(storage, 'loadStudentProfile').mockReturnValue({
      fullName: '',
      registrationNumber: '',
      email: '',
    })
    vi.spyOn(storage, 'loadRequests').mockReturnValue([])
    vi.spyOn(storage, 'saveStudentProfile').mockImplementation(() => {})
    vi.spyOn(storage, 'saveRequests').mockImplementation(() => {})
  })

  it('records requests with id and createdAt', () => {
    const { result } = renderHook(() => usePortalState())

    act(() => {
      result.current.handleRecordRequest({
        type: 'feedback',
        rating: 5,
        summary: 'Great portal',
      })
    })

    expect(result.current.requests).toHaveLength(1)
    expect(result.current.requests[0].type).toBe('feedback')
    expect(result.current.requests[0].id).toMatch(/^feedback-/)
    expect(storage.saveRequests).toHaveBeenCalled()
  })
})
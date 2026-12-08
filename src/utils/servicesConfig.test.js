import { describe, expect, it } from 'vitest'
import {
  calculateDocumentCost,
  calculateFeedbackSummary,
  getSlotsForDepartment,
  isValidMpesaReference,
} from './servicesConfig'

describe('servicesConfig helpers', () => {
  it('calculates per-document pricing and collection fees', () => {
    expect(calculateDocumentCost('Academic Transcript', 2, 'Email')).toEqual({
      unitCost: 500,
      collectionFee: 50,
      subtotal: 1000,
      totalCost: 1050,
    })

    expect(
      calculateDocumentCost('Completion Letter', 1, 'Physical Collection'),
    ).toEqual({
      unitCost: 250,
      collectionFee: 0,
      subtotal: 250,
      totalCost: 250,
    })
  })

  it('returns department-specific slots and default fallback', () => {
    expect(getSlotsForDepartment('Finance')).toContain('09:00')
    expect(getSlotsForDepartment('Unknown Dept')).toContain('08:30')
  })

  it('validates M-Pesa transaction references', () => {
    expect(isValidMpesaReference('sgr8k2l9m1')).toBe(true)
    expect(isValidMpesaReference('1234')).toBe(false)
    expect(isValidMpesaReference('BAD-REF!')).toBe(false)
  })

  it('computes feedback count and average rating', () => {
    expect(calculateFeedbackSummary([])).toEqual({
      count: 0,
      averageRating: 0,
    })

    expect(
      calculateFeedbackSummary([
        { type: 'feedback', rating: 5 },
        { type: 'feedback', rating: 4 },
        { type: 'ict', rating: 1 },
      ]),
    ).toEqual({
      count: 2,
      averageRating: 4.5,
    })
  })
})

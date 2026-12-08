export const DOCUMENT_CATALOG = [
  { name: 'Academic Transcript', unitCost: 500 },
  { name: 'Provisional Results', unitCost: 200 },
  { name: 'Graduation Letter', unitCost: 300 },
  { name: 'Completion Letter', unitCost: 250 },
]

export const COLLECTION_METHODS = [
  { name: 'Physical Collection', fee: 0 },
  { name: 'Email', fee: 50 },
]

export const DEPARTMENT_TIME_SLOTS = {
  'Academic Affairs': ['08:30', '09:30', '10:30', '11:30', '14:00', '15:00', '16:00'],
  Finance: ['08:30', '09:00', '10:00', '11:00', '14:00', '15:30'],
  'Student Affairs': ['09:00', '10:00', '11:30', '14:00', '15:00', '16:00'],
  'ICT Department': ['08:30', '09:30', '11:00', '14:00', '15:00', '16:30'],
  Admissions: ['08:30', '10:00', '11:30', '14:30', '16:00'],
}

export const DEFAULT_TIME_SLOTS = [
  '08:30',
  '09:30',
  '10:30',
  '11:30',
  '14:00',
  '15:00',
  '16:00',
]

export const MPESA_REFERENCE_REGEX = /^[A-Z0-9]{8,12}$/

export function getDocumentUnitCost(documentType) {
  const match = DOCUMENT_CATALOG.find((item) => item.name === documentType)
  return match ? match.unitCost : 0
}

export function getCollectionFee(collectionMethod) {
  const match = COLLECTION_METHODS.find((item) => item.name === collectionMethod)
  return match ? match.fee : 0
}

export function calculateDocumentCost(documentType, copies, collectionMethod) {
  const unitCost = getDocumentUnitCost(documentType)
  const collectionFee = getCollectionFee(collectionMethod)
  const validCopies = Number.isInteger(copies) && copies > 0 ? copies : 0
  const subtotal = unitCost * validCopies
  return {
    unitCost,
    collectionFee,
    subtotal,
    totalCost: subtotal + collectionFee,
  }
}

export function getSlotsForDepartment(department) {
  return DEPARTMENT_TIME_SLOTS[department] || DEFAULT_TIME_SLOTS
}

export function isValidMpesaReference(value) {
  return MPESA_REFERENCE_REGEX.test(value.trim().toUpperCase())
}

export function calculateFeedbackSummary(requests = []) {
  const feedbackItems = requests.filter(
    (item) => item.type === 'feedback' && typeof item.rating === 'number',
  )

  if (feedbackItems.length === 0) {
    return { count: 0, averageRating: 0 }
  }

  const sum = feedbackItems.reduce((total, item) => total + item.rating, 0)
  return {
    count: feedbackItems.length,
    averageRating: Number((sum / feedbackItems.length).toFixed(1)),
  }
}

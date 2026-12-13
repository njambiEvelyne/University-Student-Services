import { ROUTES } from './routes'

export const SERVICES = [
  {
    id: 'registration',
    path: ROUTES.registration,
    title: 'Student Registration',
    description: 'Register your student details and programme information.',
  },
  {
    id: 'appointment',
    path: ROUTES.appointments,
    title: 'Appointment Booking',
    description: 'Schedule appointments with university departments.',
  },
  {
    id: 'documents',
    path: ROUTES.documents,
    title: 'Academic Documents',
    description: 'Request transcripts and other academic documents.',
  },
  {
    id: 'ict',
    path: ROUTES.ictSupport,
    title: 'ICT Support',
    description: 'Report technical problems and get assistance.',
  },
  {
    id: 'feedback',
    path: ROUTES.feedback,
    title: 'Service Feedback',
    description: 'Rate university services and share your experience.',
  },
]

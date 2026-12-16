export const ROUTES = {
  home: '/',
  login: '/login',
  signup: '/signup',
  registration: '/registration',
  appointments: '/appointments',
  documents: '/documents',
  ictSupport: '/ict-support',
  feedback: '/feedback',
  requests: '/requests',
}

/** Public routes that render without the portal shell chrome */
export const PUBLIC_ROUTE_PATHS = [ROUTES.login, ROUTES.signup]

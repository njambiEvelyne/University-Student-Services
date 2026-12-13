import { ROUTES } from './routes'

export const PORTAL_NAV_ITEMS = [
  { id: 'dashboard', path: ROUTES.home, label: 'Dashboard', icon: 'dashboard' },
  {
    id: 'requests',
    path: ROUTES.requests,
    label: 'My Requests',
    icon: 'requests',
    showRequestCount: true,
  },
]

export const PRIMARY_HEADER_LINKS = [
  { id: 'home', path: ROUTES.home, label: 'Home', end: true },
  {
    id: 'requests',
    path: ROUTES.requests,
    label: 'My Requests',
    showRequestCount: true,
  },
]
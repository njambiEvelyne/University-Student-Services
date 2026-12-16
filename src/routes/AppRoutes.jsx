import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from '../components/auth/LoginPage'
import ProtectedRoute from '../components/auth/ProtectedRoute'
import SignupPage from '../components/auth/SignupPage'
import FormPage from '../components/layout/FormPage'
import Dashboard from '../components/portal/Dashboard'
import MyRequests from '../components/requests/MyRequests'
import AppointmentBooking from '../components/services/AppointmentBooking'
import DocumentRequest from '../components/services/DocumentRequest'
import ICTSupport from '../components/services/ICTSupport'
import ServiceFeedback from '../components/services/ServiceFeedback'
import StudentRegistration from '../components/services/StudentRegistration'
import { ROUTES } from '../config/routes'

function AppRoutes({
  studentProfile,
  requests,
  handleProfileUpdate,
  handleRecordRequest,
  handleClearRequests,
}) {
  return (
    <Routes>
      {/* Public routes — render outside PortalShell */}
      <Route path={ROUTES.login} element={<LoginPage />} />
      <Route path={ROUTES.signup} element={<SignupPage />} />

      {/* Protected portal routes */}
      <Route
        path={ROUTES.home}
        element={
          <ProtectedRoute>
            <Dashboard studentProfile={studentProfile} />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.registration}
        element={
          <ProtectedRoute>
            <FormPage>
              <StudentRegistration
                studentProfile={studentProfile}
                onProfileUpdate={handleProfileUpdate}
                onRecordRequest={handleRecordRequest}
              />
            </FormPage>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.appointments}
        element={
          <ProtectedRoute>
            <FormPage>
              <AppointmentBooking
                studentProfile={studentProfile}
                existingRequests={requests}
                onRecordRequest={handleRecordRequest}
              />
            </FormPage>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.documents}
        element={
          <ProtectedRoute>
            <FormPage>
              <DocumentRequest
                studentProfile={studentProfile}
                onRecordRequest={handleRecordRequest}
              />
            </FormPage>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ictSupport}
        element={
          <ProtectedRoute>
            <FormPage>
              <ICTSupport
                studentProfile={studentProfile}
                onRecordRequest={handleRecordRequest}
              />
            </FormPage>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.feedback}
        element={
          <ProtectedRoute>
            <FormPage>
              <ServiceFeedback onRecordRequest={handleRecordRequest} />
            </FormPage>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.requests}
        element={
          <ProtectedRoute>
            <FormPage>
              <MyRequests
                requests={requests}
                onClearRequests={handleClearRequests}
              />
            </FormPage>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  )
}

export default AppRoutes

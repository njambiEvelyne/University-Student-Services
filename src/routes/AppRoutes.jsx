import { Navigate, Route, Routes } from 'react-router-dom'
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
      <Route
        path={ROUTES.home}
        element={<Dashboard studentProfile={studentProfile} />}
      />
      <Route
        path={ROUTES.registration}
        element={
          <FormPage>
            <StudentRegistration
              studentProfile={studentProfile}
              onProfileUpdate={handleProfileUpdate}
              onRecordRequest={handleRecordRequest}
            />
          </FormPage>
        }
      />
      <Route
        path={ROUTES.appointments}
        element={
          <FormPage>
            <AppointmentBooking
              studentProfile={studentProfile}
              existingRequests={requests}
              onRecordRequest={handleRecordRequest}
            />
          </FormPage>
        }
      />
      <Route
        path={ROUTES.documents}
        element={
          <FormPage>
            <DocumentRequest
              studentProfile={studentProfile}
              onRecordRequest={handleRecordRequest}
            />
          </FormPage>
        }
      />
      <Route
        path={ROUTES.ictSupport}
        element={
          <FormPage>
            <ICTSupport
              studentProfile={studentProfile}
              onRecordRequest={handleRecordRequest}
            />
          </FormPage>
        }
      />
      <Route
        path={ROUTES.feedback}
        element={
          <FormPage>
            <ServiceFeedback onRecordRequest={handleRecordRequest} />
          </FormPage>
        }
      />
      <Route
        path={ROUTES.requests}
        element={
          <FormPage>
            <MyRequests
              requests={requests}
              onClearRequests={handleClearRequests}
            />
          </FormPage>
        }
      />
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  )
}

export default AppRoutes
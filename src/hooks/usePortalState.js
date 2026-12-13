import { useState } from 'react'
import {
  loadRequests,
  loadStudentProfile,
  saveRequests,
  saveStudentProfile,
} from '../utils/storage'

export function usePortalState() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [studentProfile, setStudentProfile] = useState(() => loadStudentProfile())
  const [requests, setRequests] = useState(() => loadRequests())

  const closeSidebar = () => setIsSidebarOpen(false)

  const handleProfileUpdate = (profile) => {
    setStudentProfile(profile)
    saveStudentProfile(profile)
  }

  const handleRecordRequest = (entry) => {
    const newRecord = {
      ...entry,
      id: `${entry.type}-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }

    setRequests((prev) => {
      const updated = [newRecord, ...prev]
      saveRequests(updated)
      return updated
    })
  }

  const handleClearRequests = () => {
    setRequests([])
    saveRequests([])
  }

  return {
    isSidebarOpen,
    setIsSidebarOpen,
    closeSidebar,
    studentProfile,
    requests,
    handleProfileUpdate,
    handleRecordRequest,
    handleClearRequests,
  }
}
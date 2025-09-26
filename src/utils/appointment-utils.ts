// Refactored appointment logic for better readability and maintainability

// Define appointment status constants
const COMPLETED_STATUSES = ['Approved', 'Completed', 'InProgress', 'Failed']

// Helper functions for clarity
const isAppointmentCompleted = (status: string) => COMPLETED_STATUSES.includes(status)

const shouldShowInApproveRejectMode = (modeApproveReject: boolean) => modeApproveReject

const shouldShowForCompletedAppointment = (appointmentStatus: string) => isAppointmentCompleted(appointmentStatus)

// Original complex logic (for reference):
// const showDateTimeInfo = (!FWRole && modeApproveReject) ||
//     (FWRole && modeApproveReject) ||
//     (FWRole && [statuses].includes(appointment.status)) ||
//     (!FWRole && [statuses].includes(appointment.status))

// Simplified clean logic - The original logic can be simplified because:
// 1. Both FWRole and !FWRole conditions check the same things
// 2. FWRole parameter doesn't actually affect the outcome
// 3. We can remove FWRole entirely
export const shouldShowDateTimeInfo = (
  modeApproveReject: boolean,
  appointmentStatus: string
): boolean => {
  return shouldShowInApproveRejectMode(modeApproveReject) || shouldShowForCompletedAppointment(appointmentStatus)
}

// Alternative with explicit readable conditions:
export const shouldShowDateTimeInfoExplicit = (
  modeApproveReject: boolean,
  appointmentStatus: string
): boolean => {
  // Always show in approve/reject mode
  if (modeApproveReject) return true

  // Always show for completed appointments
  if (isAppointmentCompleted(appointmentStatus)) return true

  return false
}

// Usage examples:
// const showInfo = shouldShowDateTimeInfo(modeApproveReject, appointment.status)
// const showInfoAlt = shouldShowDateTimeInfoExplicit(modeApproveReject, appointment.status)
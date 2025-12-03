export interface UserInfo {
  userId: number;
  email: string;
  firstName?: string;
  lastName?: string;
  npi?: string;
}

export interface ContactDetails {
  phoneNumber: string;
  addressId?: number;
  address1?: string;
  address2?: string;
  county?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
}

export interface Preference {
  preferenceId: number;
  value: string;
}

export interface PreferredDay {
  preferredDay: string;
  preferredFrom: string; // HH:mm:ss format
  preferredTo: string;   // HH:mm:ss format
}

export interface Availability {
  duration: 'Week' | 'Month';
  totalTimeInHours: string;
  preferredDays: PreferredDay[];
}

export interface PlannedLeaveOfAbsence {
  startDate: string;
  endDate: string;
  reason?: string;
}

export interface CandidateProfile {
  user: UserInfo;
  contactDetails: ContactDetails;
  preferences: Preference[];
  availability: Availability;
  plannedLeaveOfAbsence?: PlannedLeaveOfAbsence | null;
}

export interface CandidateProfileResponse extends CandidateProfile {
  id: string;
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface SubmitApplicationResponse {
  success: boolean;
  message: string;
  submissionId: string;
  submittedAt: string;
}

export interface UploadedFile {
  id: string;
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
}

export interface UploadFilesResponse {
  success: boolean;
  message: string;
  files: UploadedFile[];
}

export interface APIError {
  message: string;
  statusCode: number;
  error?: string;
}

/**
 * Response from GET /candidate/v1/candidate/{candidateId}/profile
 */
export interface CandidateDetailsResponse {
  candidatePhoneNumber: string;
  applicationId: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  emailId: string;
  availability: string;
  willingToDriveInMiles: number;
}

export interface SendOTPRequest {
  phoneNumber?: string; // Optional - returned from API, not sent
  applicationId: string; // Required - the application ID from URL
  candidateId?: string; // Deprecated - use applicationId instead
}

export interface SendOTPResponse {
  success: boolean;
  message: string;
  otpId: string;
  phoneNumber: string;
  candidateId: string | null;
  applicationId: string;
}

export interface VerifyOTPRequest {
  otpId: string;
  otp: string;
  applicationId: string;
}

export interface VerifyOTPResponse {
  success: boolean;
  message: string;
  token: string;
  candidateId: string;
  candidateData?: {
    id: string;
    firstName?: string;
    lastName?: string;
    phoneNumber: string;
    email?: string;
  };
  loginDetails?: {
    FirstLoggedInTime?: string;
  };
}

export interface ResendOTPRequest {
  phoneNumber?: string; // Optional - for backward compatibility
  applicationId?: string; // Application ID from URL
  candidateId?: string; // Deprecated - use applicationId instead
  otpId?: string;
}

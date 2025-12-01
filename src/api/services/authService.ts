import axiosClient from '../client/axiosClient';
import type {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  VerifyOTPResponse,
  ResendOTPRequest,
} from '../types';

export const authService = {
  /**
   * Send OTP to phone number
   * POST /candidate/v1/otp/send/candidate/{phoneNumber}
   */
  sendOTP: async (request: SendOTPRequest): Promise<SendOTPResponse> => {
    try {
      const applicationId = request.applicationId || request.candidateId;
      if (!applicationId) {
        throw new Error('Application ID is required');
      }
      
      // Send OTP using the real API endpoint
      const response = await axiosClient.post(`/candidate/v1/otp/send/application/${applicationId}`);

      // Parse real API response: { otpIdentifier, toNumber }
      return {
        success: true,
        message: 'OTP sent successfully',
        otpId: response.data.otpIdentifier,
        phoneNumber: response.data.toNumber,
      };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to send OTP';
      throw {
        success: false,
        message: errorMessage,
        otpId: '',
        phoneNumber: '',
      };
    }
  },

  /**
   * Verify OTP code
   * POST /candidate/v1/otp/{otpIdentifier}/validate
   * Response: { isValid, accessToken, loginDetails }
   */
  verifyOTP: async (request: VerifyOTPRequest): Promise<VerifyOTPResponse> => {
    try {
      // Validate OTP using the real API endpoint
      const response = await axiosClient.post(`/candidate/v1/otp/${request.otpId}/validate`, {
        otp: request.otp,
      });

      // Check if OTP is valid
      if (!response.data.isValid) {
        throw new Error('Invalid OTP code');
      }

      if (!request.candidateId) {
        throw new Error('Candidate ID is required');
      }

      // Extract access token from response
      const accessToken = response.data.accessToken;

      // Extract login details from response
      const loginDetails = response.data.loginDetails;

      // Store access token (will be used as Bearer token in subsequent calls) and candidate ID
      localStorage.setItem('authToken', accessToken);
      localStorage.setItem('candidateId', request.candidateId);

      // Store first logged in time if available
      if (loginDetails?.FirstLoggedInTime) {
        localStorage.setItem('firstLoggedInTime', loginDetails.FirstLoggedInTime);
      }

      return {
        success: true,
        message: 'OTP verified successfully',
        token: accessToken,
        candidateId: request.candidateId,
        candidateData: {
          id: request.candidateId,
          phoneNumber: request.phoneNumber,
        },
        loginDetails,
      };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to verify OTP';
      throw {
        success: false,
        message: errorMessage,
        token: '',
        candidateId: '',
      };
    }
  },

  /**
   * Resend OTP code
   */
  resendOTP: async (request: ResendOTPRequest): Promise<SendOTPResponse> => {
    try {
      // Simply call sendOTP again with applicationId
      const appId = request.applicationId || request.candidateId || request.phoneNumber;
      return await authService.sendOTP({
        applicationId: appId!,
      });
    } catch (error: any) {
      throw {
        success: false,
        message: error.message || 'Failed to resend OTP',
        otpId: '',
      };
    }
  },

  /**
   * Logout - clear session
   */
  logout: async (sessionId: string): Promise<void> => {
    try {
      await axiosClient.delete(`/sessions/${sessionId}`);
      localStorage.removeItem('authToken');
      localStorage.removeItem('candidateId');
    } catch (error: any) {
      // Still clear local storage even if API call fails
      localStorage.removeItem('authToken');
      localStorage.removeItem('candidateId');
      throw error;
    }
  },
};

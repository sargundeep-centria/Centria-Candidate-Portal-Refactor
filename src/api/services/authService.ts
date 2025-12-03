import axiosClient from '../client/axiosClient';
import type {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  VerifyOTPResponse,
  ResendOTPRequest,
} from '../types';

export const authService = {
  sendOTP: async (request: SendOTPRequest): Promise<SendOTPResponse> => {
    try {
      const applicationId = request.applicationId || request.candidateId;
      if (!applicationId) {
        throw new Error('Application ID is required');
      }
      
      const response = await axiosClient.post(`/candidate/v1/otp/send/application/${applicationId}`);

      return {
        success: true,
        message: 'OTP sent successfully',
        otpId: response.data.otpIdentifier,
        phoneNumber: response.data.toNumber,
        candidateId: response.data.candidateId,
        applicationId: response.data.applicationId,
      };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to send OTP';
      throw {
        success: false,
        message: errorMessage,
        otpId: '',
        phoneNumber: '',
        candidateId: null,
        applicationId: '',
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
      const response = await axiosClient.post(`/candidate/v1/otp/${request.otpId}/validate`, {
        otp: request.otp,
      });

      if (!response.data.isValid) {
        throw new Error('Invalid OTP code');
      }

      const accessToken = response.data.accessToken;
      const loginDetails = response.data.loginDetails;

      localStorage.setItem('authToken', accessToken);

      if (loginDetails?.FirstLoggedInTime) {
        localStorage.setItem('firstLoggedInTime', loginDetails.FirstLoggedInTime);
      }

      return {
        success: true,
        message: 'OTP verified successfully',
        token: accessToken,
        candidateId: request.applicationId,
        candidateData: {
          id: request.applicationId,
          phoneNumber: '',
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

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authService } from '../../api/services/authService';
import type {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  VerifyOTPResponse,
  ResendOTPRequest,
} from '../../api/types';

// ==========================================
// Auth State Interface
// ==========================================

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  candidateId: string | null;
  applicationId: string | null; // Application ID from URL params (used for API calls)
  phoneNumber: string | null; // Actual phone number from API response (for display)
  otpId: string | null;
  otpSentAt: number | null;
  loading: boolean;
  error: string | null;
  otpVerificationAttempts: number;
}

// ==========================================
// Initial State
// ==========================================

const initialState: AuthState = {
  isAuthenticated: !!localStorage.getItem('authToken'),
  token: localStorage.getItem('authToken'),
  candidateId: localStorage.getItem('candidateId'),
  applicationId: null,
  phoneNumber: null,
  otpId: null,
  otpSentAt: null,
  loading: false,
  error: null,
  otpVerificationAttempts: 0,
};

// ==========================================
// Async Thunks
// ==========================================

/**
 * Send OTP Thunk
 */
export const sendOTPThunk = createAsyncThunk<
  SendOTPResponse & { applicationId: string },
  SendOTPRequest,
  { rejectValue: string }
>(
  'auth/sendOTP',
  async (request, { rejectWithValue }) => {
    try {
      const response = await authService.sendOTP(request);
      // Include applicationId from request in the response
      return {
        ...response,
        applicationId: request.applicationId || request.candidateId || '',
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to send OTP');
    }
  }
);

/**
 * Verify OTP Thunk
 */
export const verifyOTPThunk = createAsyncThunk<
  VerifyOTPResponse,
  VerifyOTPRequest,
  { rejectValue: string }
>(
  'auth/verifyOTP',
  async (request, { rejectWithValue }) => {
    try {
      const response = await authService.verifyOTP(request);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to verify OTP');
    }
  }
);

/**
 * Resend OTP Thunk
 */
export const resendOTPThunk = createAsyncThunk<
  SendOTPResponse & { applicationId: string },
  ResendOTPRequest,
  { rejectValue: string }
>(
  'auth/resendOTP',
  async (request, { rejectWithValue }) => {
    try {
      const response = await authService.resendOTP(request);
      // Include applicationId from request in the response
      return {
        ...response,
        applicationId: request.applicationId || '',
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to resend OTP');
    }
  }
);

// ==========================================
// Auth Slice
// ==========================================

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Logout action
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.candidateId = null;
      state.applicationId = null;
      state.phoneNumber = null;
      state.otpId = null;
      state.otpSentAt = null;
      state.error = null;
      state.otpVerificationAttempts = 0;
      localStorage.removeItem('authToken');
      localStorage.removeItem('candidateId');
    },
    
    // Clear error
    clearError: (state) => {
      state.error = null;
    },
    
    // Set application ID
    setApplicationId: (state, action: PayloadAction<string>) => {
      state.applicationId = action.payload;
    },
  },
  extraReducers: (builder) => {
    // ==========================================
    // Send OTP
    // ==========================================
    builder.addCase(sendOTPThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    
    builder.addCase(sendOTPThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.otpId = action.payload.otpId;
      state.applicationId = action.payload.applicationId; // Store application ID for API calls
      state.phoneNumber = action.payload.phoneNumber; // Store phone number from API response for display
      state.otpSentAt = Date.now();
      state.error = null;
    });
    
    builder.addCase(sendOTPThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Failed to send OTP';
    });
    
    // ==========================================
    // Verify OTP
    // ==========================================
    builder.addCase(verifyOTPThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    
    builder.addCase(verifyOTPThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.candidateId = action.payload.candidateId;
      state.error = null;
      state.otpVerificationAttempts = 0;
    });
    
    builder.addCase(verifyOTPThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Failed to verify OTP';
      state.otpVerificationAttempts += 1;
    });
    
    // ==========================================
    // Resend OTP
    // ==========================================
    builder.addCase(resendOTPThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    
    builder.addCase(resendOTPThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.otpId = action.payload.otpId;
      state.applicationId = action.payload.applicationId; // Store application ID for API calls
      state.phoneNumber = action.payload.phoneNumber; // Store phone number from API response for display
      state.otpSentAt = Date.now();
      state.error = null;
      state.otpVerificationAttempts = 0;
    });
    
    builder.addCase(resendOTPThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Failed to resend OTP';
    });
  },
});

// ==========================================
// Export Actions and Reducer
// ==========================================

export const { logout, clearError, setApplicationId } = authSlice.actions;

export default authSlice.reducer;

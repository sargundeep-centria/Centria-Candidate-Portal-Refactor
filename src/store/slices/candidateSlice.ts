import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  CandidateProfile,
  UserInfo,
  ContactDetails,
  Preference,
  Availability,
  PlannedLeaveOfAbsence,
  APIError,
} from '../../api/types';
import * as candidateService from '../../api/services/candidateService';

// ==========================================
// State Interface
// ==========================================

export interface CandidateState {
  // Profile data
  profile: {
    user: UserInfo | null;
    contactDetails: ContactDetails | null;
    preferences: Preference[];
    availability: Availability | null;
    plannedLeaveOfAbsence: PlannedLeaveOfAbsence | null;
  };
  
  // Certifications data (RBT cert, etc.)
  certifications: {
    rbtCertNumber?: string;
    rbtCertDate?: string;
    rbtExpirationDate?: string;
    [key: string]: any; // Allow other certification fields
  };
  
  // Application status
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected';
  
  // Loading states for different operations
  loading: {
    getProfile: boolean;
    savePersonalDetails: boolean;
    saveEmploymentPreferences: boolean;
    saveAvailability: boolean;
    saveCertifications: boolean;
    submitApplication: boolean;
  };
  
  // Errors
  error: string | null;
  
  // Timestamps
  lastSaved: string | null;
  submittedAt: string | null;
  
  // Upload state
  uploadedFiles: Array<{
    id: string;
    fileName: string;
    fileUrl: string;
    uploadedAt: string;
  }>;
}

const initialState: CandidateState = {
  profile: {
    user: null,
    contactDetails: null,
    preferences: [],
    availability: null,
    plannedLeaveOfAbsence: null,
  },
  certifications: {},
  status: 'draft',
  loading: {
    getProfile: false,
    savePersonalDetails: false,
    saveEmploymentPreferences: false,
    saveAvailability: false,
    saveCertifications: false,
    submitApplication: false,
  },
  error: null,
  lastSaved: null,
  submittedAt: null,
  uploadedFiles: [],
};

// ==========================================
// Async Thunks
// ==========================================

export const getProfileThunk = createAsyncThunk<
  CandidateProfile,
  { candidateId: string },
  { rejectValue: string }
>('candidate/getProfile', async ({ candidateId }, { rejectWithValue }) => {
  try {
    const profile = await candidateService.getProfile(candidateId);
    return profile;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to load profile');
  }
});

export const savePersonalDetailsThunk = createAsyncThunk<
  CandidateProfile,
  { candidateId: string; user: UserInfo; contactDetails: ContactDetails },
  { rejectValue: string }
>('candidate/savePersonalDetails', async ({ candidateId, user, contactDetails }, { rejectWithValue }) => {
  try {
    const profile = await candidateService.saveProfile(candidateId, {
      user,
      contactDetails,
      preferences: [],
      availability: {
        duration: 'Week',
        totalTimeInHours: '0',
        preferredDays: [],
      },
    });
    return profile;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to save personal details');
  }
});

export const saveEmploymentPreferencesThunk = createAsyncThunk<
  CandidateProfile,
  { candidateId: string; preferences: Preference[] },
  { rejectValue: string }
>('candidate/saveEmploymentPreferences', async ({ candidateId, preferences }, { rejectWithValue, getState }) => {
  try {
    const state = getState() as any;
    const currentProfile = state.candidate.profile;
    
    const profile = await candidateService.saveProfile(candidateId, {
      user: currentProfile.user,
      contactDetails: currentProfile.contactDetails,
      preferences,
      availability: currentProfile.availability || {
        duration: 'Week',
        totalTimeInHours: '0',
        preferredDays: [],
      },
    });
    return profile;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to save employment preferences');
  }
});

export const saveAvailabilityThunk = createAsyncThunk<
  CandidateProfile,
  { candidateId: string; availability: Availability; plannedLeaveOfAbsence?: PlannedLeaveOfAbsence | null },
  { rejectValue: string }
>('candidate/saveAvailability', async ({ candidateId, availability, plannedLeaveOfAbsence }, { rejectWithValue, getState }) => {
  try {
    const state = getState() as any;
    const currentProfile = state.candidate.profile;
    
    const profile = await candidateService.saveProfile(candidateId, {
      user: currentProfile.user,
      contactDetails: currentProfile.contactDetails,
      preferences: currentProfile.preferences,
      availability,
      plannedLeaveOfAbsence,
    });
    return profile;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to save availability');
  }
});

export const saveCertificationsThunk = createAsyncThunk<
  { success: boolean },
  { candidateId: string; certifications: any },
  { rejectValue: string }
>('candidate/saveCertifications', async ({ candidateId, certifications }, { rejectWithValue }) => {
  try {
    // Note: Certifications might be a separate endpoint or part of profile
    // For now, we'll just store locally and return success
    // This will be updated when the actual API is available
    return { success: true };
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to save certifications');
  }
});

export const submitApplicationThunk = createAsyncThunk<
  { success: boolean; submittedAt: string },
  { candidateId: string },
  { rejectValue: string }
>('candidate/submitApplication', async ({ candidateId }, { rejectWithValue }) => {
  try {
    const response = await candidateService.submitApplication(candidateId);
    return {
      success: response.success,
      submittedAt: response.submittedAt,
    };
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to submit application');
  }
});

export const uploadFilesThunk = createAsyncThunk<
  Array<{ id: string; fileName: string; fileUrl: string; uploadedAt: string }>,
  { candidateId: string; files: File[] },
  { rejectValue: string }
>('candidate/uploadFiles', async ({ candidateId, files }, { rejectWithValue }) => {
  try {
    const response = await candidateService.uploadFiles(candidateId, files);
    return response.files;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to upload files');
  }
});

// ==========================================
// Slice
// ==========================================

const candidateSlice = createSlice({
  name: 'candidate',
  initialState,
  reducers: {
    // Clear error
    clearCandidateError: (state) => {
      state.error = null;
    },
    
    // Update local state (for form changes before saving)
    updateUserInfo: (state, action: PayloadAction<Partial<UserInfo>>) => {
      state.profile.user = {
        ...state.profile.user,
        ...action.payload,
      } as UserInfo;
    },
    
    updateContactDetails: (state, action: PayloadAction<Partial<ContactDetails>>) => {
      state.profile.contactDetails = {
        ...state.profile.contactDetails,
        ...action.payload,
      } as ContactDetails;
    },
    
    updatePreferences: (state, action: PayloadAction<Preference[]>) => {
      state.profile.preferences = action.payload;
    },
    
    updateAvailability: (state, action: PayloadAction<Availability>) => {
      state.profile.availability = action.payload;
    },
    
    updateCertifications: (state, action: PayloadAction<any>) => {
      state.certifications = {
        ...state.certifications,
        ...action.payload,
      };
    },
    
    // Reset candidate state (on logout)
    resetCandidateState: () => initialState,
  },
  extraReducers: (builder) => {
    // Get Profile
    builder.addCase(getProfileThunk.pending, (state) => {
      state.loading.getProfile = true;
      state.error = null;
    });
    builder.addCase(getProfileThunk.fulfilled, (state, action) => {
      state.loading.getProfile = false;
      state.profile.user = action.payload.user;
      state.profile.contactDetails = action.payload.contactDetails;
      state.profile.preferences = action.payload.preferences;
      state.profile.availability = action.payload.availability;
      state.profile.plannedLeaveOfAbsence = action.payload.plannedLeaveOfAbsence || null;
    });
    builder.addCase(getProfileThunk.rejected, (state, action) => {
      state.loading.getProfile = false;
      state.error = action.payload || 'Failed to load profile';
    });
    
    // Save Personal Details
    builder.addCase(savePersonalDetailsThunk.pending, (state) => {
      state.loading.savePersonalDetails = true;
      state.error = null;
    });
    builder.addCase(savePersonalDetailsThunk.fulfilled, (state, action) => {
      state.loading.savePersonalDetails = false;
      state.profile.user = action.payload.user;
      state.profile.contactDetails = action.payload.contactDetails;
      state.lastSaved = new Date().toISOString();
    });
    builder.addCase(savePersonalDetailsThunk.rejected, (state, action) => {
      state.loading.savePersonalDetails = false;
      state.error = action.payload || 'Failed to save personal details';
    });
    
    // Save Employment Preferences
    builder.addCase(saveEmploymentPreferencesThunk.pending, (state) => {
      state.loading.saveEmploymentPreferences = true;
      state.error = null;
    });
    builder.addCase(saveEmploymentPreferencesThunk.fulfilled, (state, action) => {
      state.loading.saveEmploymentPreferences = false;
      state.profile.preferences = action.payload.preferences;
      state.lastSaved = new Date().toISOString();
    });
    builder.addCase(saveEmploymentPreferencesThunk.rejected, (state, action) => {
      state.loading.saveEmploymentPreferences = false;
      state.error = action.payload || 'Failed to save employment preferences';
    });
    
    // Save Availability
    builder.addCase(saveAvailabilityThunk.pending, (state) => {
      state.loading.saveAvailability = true;
      state.error = null;
    });
    builder.addCase(saveAvailabilityThunk.fulfilled, (state, action) => {
      state.loading.saveAvailability = false;
      state.profile.availability = action.payload.availability;
      state.profile.plannedLeaveOfAbsence = action.payload.plannedLeaveOfAbsence || null;
      state.lastSaved = new Date().toISOString();
    });
    builder.addCase(saveAvailabilityThunk.rejected, (state, action) => {
      state.loading.saveAvailability = false;
      state.error = action.payload || 'Failed to save availability';
    });
    
    // Save Certifications
    builder.addCase(saveCertificationsThunk.pending, (state) => {
      state.loading.saveCertifications = true;
      state.error = null;
    });
    builder.addCase(saveCertificationsThunk.fulfilled, (state, action) => {
      state.loading.saveCertifications = false;
      state.lastSaved = new Date().toISOString();
    });
    builder.addCase(saveCertificationsThunk.rejected, (state, action) => {
      state.loading.saveCertifications = false;
      state.error = action.payload || 'Failed to save certifications';
    });
    
    // Submit Application
    builder.addCase(submitApplicationThunk.pending, (state) => {
      state.loading.submitApplication = true;
      state.error = null;
    });
    builder.addCase(submitApplicationThunk.fulfilled, (state, action) => {
      state.loading.submitApplication = false;
      state.status = 'submitted';
      state.submittedAt = action.payload.submittedAt;
    });
    builder.addCase(submitApplicationThunk.rejected, (state, action) => {
      state.loading.submitApplication = false;
      state.error = action.payload || 'Failed to submit application';
    });
    
    // Upload Files
    builder.addCase(uploadFilesThunk.pending, (state) => {
      state.error = null;
    });
    builder.addCase(uploadFilesThunk.fulfilled, (state, action) => {
      state.uploadedFiles = [...state.uploadedFiles, ...action.payload];
    });
    builder.addCase(uploadFilesThunk.rejected, (state, action) => {
      state.error = action.payload ?? 'Failed to upload files';
    });
  },
});

export const {
  clearCandidateError,
  updateUserInfo,
  updateContactDetails,
  updatePreferences,
  updateAvailability,
  updateCertifications,
  resetCandidateState,
} = candidateSlice.actions;

export default candidateSlice.reducer;

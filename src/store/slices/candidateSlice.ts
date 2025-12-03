import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  CandidateDetailsResponse,
  UserInfo,
  ContactDetails,
  Preference,
  Availability,
  PlannedLeaveOfAbsence,
} from '../../api/types';
import * as candidateService from '../../api/services/candidateService';
import { formatPhoneNumber } from '../../utility/functions';
import { WizardSectionId } from '../../types/wizardSections';

export interface EmploymentPreferencesData {
  hoursPerWeek: string;
  workAtCenter: boolean;
  workInHome: boolean;
  avoidDogs: boolean;
  avoidCats: boolean;
  avoidSmoking: boolean;
  travelTime: string;
  willingToTransport: boolean;
  languagesSpoken: string[];
}

export interface CandidateState {
  profile: {
    user: UserInfo | null;
    contactDetails: ContactDetails | null;
    preferences: Preference[];
    employmentPreferences: EmploymentPreferencesData | null;
    availability: Availability | null;
    plannedLeaveOfAbsence: PlannedLeaveOfAbsence | null;
  };
  certifications: {
    rbtCertNumber?: string;
    rbtCertDate?: string;
    rbtExpirationDate?: string;
    [key: string]: any;
  };
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected';
  loading: boolean;
  error: string | null;
  lastSaved: string | null;
  submittedAt: string | null;
  uploadedFiles: Array<{
    id: string;
    fileName: string;
    fileUrl: string;
    uploadedAt: string;
  }>;
  completedSections: WizardSectionId[];
}

const initialState: CandidateState = {
  profile: {
    user: null,
    contactDetails: null,
    preferences: [],
    employmentPreferences: null,
    availability: null,
    plannedLeaveOfAbsence: null,
  },
  certifications: {},
  status: 'draft',
  loading: false,
  error: null,
  lastSaved: null,
  submittedAt: null,
  uploadedFiles: [],
  completedSections: [],
};

export const getCandidateDetailsThunk = createAsyncThunk<
  CandidateDetailsResponse,
  { applicationId: string },
  { rejectValue: string }
>('candidate/getCandidateDetails', async ({ applicationId }, { rejectWithValue }) => {
  try {
    const details = await candidateService.getCandidateDetails(applicationId);
    return details;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to load candidate details');
  }
});

const candidateSlice = createSlice({
  name: 'candidate',
  initialState,
  reducers: {
    clearCandidateError: (state) => {
      state.error = null;
    },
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
    updateEmploymentPreferences: (state, action: PayloadAction<EmploymentPreferencesData>) => {
      state.profile.employmentPreferences = action.payload;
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
    toggleSectionCompletion: (state, action: PayloadAction<{ sectionId: WizardSectionId; isComplete: boolean }>) => {
      const { sectionId, isComplete } = action.payload;
      const index = state.completedSections.indexOf(sectionId);
      
      if (isComplete && index === -1) {
        state.completedSections.push(sectionId);
      } else if (!isComplete && index !== -1) {
        state.completedSections.splice(index, 1);
      }
    },
    resetCandidateState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCandidateDetailsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCandidateDetailsThunk.fulfilled, (state, action) => {
        state.loading = false;
        const data = action.payload;
        
        if (data) {
          const formattedPhone = formatPhoneNumber(data.candidatePhoneNumber || '');
          
          state.profile.user = {
            userId: 0,
            email: data.emailId || '',
            firstName: data.firstName || '',
            lastName: data.lastName || '',
            npi: undefined,
          };
          
          state.profile.contactDetails = {
            phoneNumber: formattedPhone,
            address1: data.address || '',
            city: data.city || '',
            addressId: undefined,
            address2: undefined,
            county: undefined,
            state: undefined,
            country: undefined,
            zipCode: undefined,
          };
          
          if (data.availability) {
            state.profile.availability = {
              duration: 'Week',
              totalTimeInHours: '0',
              preferredDays: [],
            };
          }
        }
      })
      .addCase(getCandidateDetailsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load candidate details';
      });
  },
});

export const {
  clearCandidateError,
  updateUserInfo,
  updateContactDetails,
  updatePreferences,
  updateEmploymentPreferences,
  updateAvailability,
  updateCertifications,
  toggleSectionCompletion,
  resetCandidateState,
} = candidateSlice.actions;

export default candidateSlice.reducer;

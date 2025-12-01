import axiosClient from '../client/axiosClient';
import {
  CandidateProfile,
  CandidateProfileResponse,
  SubmitApplicationResponse,
  UploadFilesResponse,
  UploadedFile,
} from '../types';

/**
 * Get candidate profile by ID
 * Note: MockAPI.io stores nested objects as JSON strings, so we need to parse them
 */
export const getProfile = async (candidateId: string): Promise<CandidateProfile> => {
  try {
    const response = await axiosClient.get<CandidateProfileResponse>(`/candidates/${candidateId}`);
    const data = response.data;
    
    // Parse JSON strings if they exist (MockAPI.io limitation)
    const profile: CandidateProfile = {
      user: data.user,
      contactDetails: data.contactDetails,
      preferences: typeof data.preferences === 'string' 
        ? JSON.parse(data.preferences as any) 
        : data.preferences,
      availability: typeof data.availability === 'string'
        ? JSON.parse(data.availability as any)
        : data.availability,
      plannedLeaveOfAbsence: data.plannedLeaveOfAbsence 
        ? (typeof data.plannedLeaveOfAbsence === 'string'
          ? JSON.parse(data.plannedLeaveOfAbsence as any)
          : data.plannedLeaveOfAbsence)
        : null,
    };
    
    return profile;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get candidate profile');
  }
};

/**
 * Save/Update candidate profile
 * Note: MockAPI.io requires nested objects to be stringified
 */
export const saveProfile = async (
  candidateId: string,
  payload: CandidateProfile
): Promise<CandidateProfile> => {
  try {
    // Stringify nested objects for MockAPI.io
    const requestPayload = {
      user: payload.user,
      contactDetails: payload.contactDetails,
      preferences: JSON.stringify(payload.preferences),
      availability: JSON.stringify(payload.availability),
      plannedLeaveOfAbsence: payload.plannedLeaveOfAbsence 
        ? JSON.stringify(payload.plannedLeaveOfAbsence)
        : null,
    };
    
    const response = await axiosClient.put<CandidateProfileResponse>(
      `/candidates/${candidateId}`,
      requestPayload
    );
    
    const data = response.data;
    
    // Parse back the stringified fields
    const profile: CandidateProfile = {
      user: data.user,
      contactDetails: data.contactDetails,
      preferences: typeof data.preferences === 'string' 
        ? JSON.parse(data.preferences as any) 
        : data.preferences,
      availability: typeof data.availability === 'string'
        ? JSON.parse(data.availability as any)
        : data.availability,
      plannedLeaveOfAbsence: data.plannedLeaveOfAbsence 
        ? (typeof data.plannedLeaveOfAbsence === 'string'
          ? JSON.parse(data.plannedLeaveOfAbsence as any)
          : data.plannedLeaveOfAbsence)
        : null,
    };
    
    return profile;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to save candidate profile');
  }
};

/**
 * Submit application (mark as submitted)
 */
export const submitApplication = async (candidateId: string): Promise<SubmitApplicationResponse> => {
  try {
    const response = await axiosClient.post<SubmitApplicationResponse>(
      `/candidates/${candidateId}/submit`,
      {
        status: 'submitted',
        submittedAt: new Date().toISOString(),
      }
    );
    
    return response.data;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to submit application');
  }
};

/**
 * Upload files (certifications, documents, etc.)
 * Note: This uses FormData for multipart/form-data upload
 */
export const uploadFiles = async (
  candidateId: string,
  files: File[]
): Promise<UploadFilesResponse> => {
  try {
    const formData = new FormData();
    
    files.forEach((file, index) => {
      formData.append(`file${index}`, file);
    });
    
    formData.append('candidateId', candidateId);
    
    const response = await axiosClient.post<UploadFilesResponse>(
      `/candidates/${candidateId}/upload`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    
    return response.data;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to upload files');
  }
};

/**
 * Delete uploaded file
 */
export const deleteFile = async (candidateId: string, fileId: string): Promise<{ success: boolean }> => {
  try {
    await axiosClient.delete(`/candidates/${candidateId}/files/${fileId}`);
    return { success: true };
  } catch (error: any) {
    throw new Error(error.message || 'Failed to delete file');
  }
};

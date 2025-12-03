import axiosClient from '../client/axiosClient';
import { CandidateDetailsResponse } from '../types';

export const getCandidateDetails = async (applicationId: string): Promise<CandidateDetailsResponse> => {
  try {
    const response = await axiosClient.get<CandidateDetailsResponse>(
      `/candidate/v1/candidate/${applicationId}/profile`
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get candidate details');
  }
};

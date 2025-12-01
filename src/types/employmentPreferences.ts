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

export const EMPLOYMENT_TYPE_OPTIONS = [
  'Part-Time Employment',
  'Full-Time Employment',
  'Either Part-Time or Full-Time Employment',
];

export const WORK_SETTING_OPTIONS = [
  "Working in a client's home",
  'Working in a center',
  'Working in either setting',
];

export const AVOID_OPTIONS = [
  'Dogs in the home',
  'Cats in the home',
  'Smoking in the home',
];

export const YES_NO_OPTIONS = ['Yes', 'No'];

export const LANGUAGE_OPTIONS = [
  'English',
  'Arabic',
  'Chinese',
  'French',
  'German',
  'Hindi',
  'Lingala',
  'Not Specified',
  'Russian',
  'Spanish',
  'Urdu',
];

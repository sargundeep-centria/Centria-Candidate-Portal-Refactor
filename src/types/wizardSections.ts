export enum WizardSectionId {
  YOUR_PROFILE = 1,
  EMPLOYMENT_PREFERENCES = 2,
  CONFIRM_AVAILABILITY = 3,
  CERTIFICATIONS_DOCUMENTATION = 4,
}

export const isValidSectionId = (id: number): id is WizardSectionId => {
  return Object.values(WizardSectionId).includes(id);
};

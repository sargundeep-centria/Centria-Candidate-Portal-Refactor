export const ROUTES = {
    HOME: 'home',
    LOGIN: 'login',
    OTP_CONFIRMATION: 'otp-confirmation',
    WELCOME: 'welcome',
    PERSONAL_DETAILS: 'personal-details',
    EMPLOYMENT_PREFERENCES: 'employment-preferences',
    CONFIRM_AVAILABILITY: 'confirm-availability',
    CERTIFICATIONS_DOCUMENTATION: 'certifications-documentation',
    SUBMISSION_SUCCESS: 'submission-success',
    NOT_FOUND: 'not-found',
    ONBOARDING_ROUTE: '/onboarding',
} as const;

// Type for route values
export type RouteType = typeof ROUTES[keyof typeof ROUTES];

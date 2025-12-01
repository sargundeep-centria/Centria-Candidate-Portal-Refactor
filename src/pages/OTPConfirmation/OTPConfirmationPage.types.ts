export interface OTPConfirmationPageProps {
  phoneNumber?: string;
  onContinue?: (otp: string) => void;
  onResendCode?: () => void;
}

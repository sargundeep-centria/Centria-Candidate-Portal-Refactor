import React, { useState, useRef, KeyboardEvent, useEffect } from 'react';
import { Box, Typography, Button as MuiButton, CircularProgress } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { useNavigation } from '../../context/NavigationContext';
import { useAppDispatch, useAppSelector } from '../../store/reducers/store';
import { verifyOTPThunk, resendOTPThunk, clearError } from '../../store/slices/authSlice';
import { ROUTES } from '../../resources/routes-constants';
import { maskPhoneNumber } from '../../utility/functions';
import { Navbar, WelcomeBanner } from '@components/index';
import { loginBackground, centriaLogo } from '@assets/index';
import { OTPConfirmationPageProps } from './OTPConfirmationPage.types';
import { otpConfirmationPageStyles } from './OTPConfirmationPage.styles';

const RootContainer = styled(Box)(() => otpConfirmationPageStyles.root);
const ContentContainer = styled(Box)(() => otpConfirmationPageStyles.contentContainer);
const RightSection = styled(Box)(() => otpConfirmationPageStyles.rightSection);
const FormContainer = styled(Box)(() => otpConfirmationPageStyles.formContainer);
const LogoSection = styled(Box)(() => otpConfirmationPageStyles.logoSection);
const Logo = styled('img')(() => otpConfirmationPageStyles.logo);
const FormSection = styled(Box)(() => otpConfirmationPageStyles.formSection);
const MobileWelcomeText = styled(Typography)(() => otpConfirmationPageStyles.mobileWelcomeText);
const MobilePortalTitle = styled(Typography)(() => otpConfirmationPageStyles.mobilePortalTitle);
const InstructionText = styled(Box)(() => otpConfirmationPageStyles.instructionText);
const PhoneNumber = styled('span')(() => otpConfirmationPageStyles.phoneNumber);
const OTPContainer = styled(Box)(() => otpConfirmationPageStyles.otpContainer);
const OTPInput = styled('input')(() => otpConfirmationPageStyles.otpInput);
const ButtonContainer = styled(Box)(() => otpConfirmationPageStyles.buttonContainer);
const ContinueButton = styled(MuiButton)(() => otpConfirmationPageStyles.continueButton);
const ErrorMessage = styled(Box)(() => otpConfirmationPageStyles.errorMessage);
const ResendSection = styled(Box)(() => otpConfirmationPageStyles.resendSection);
const ResendText = styled(Typography)(() => otpConfirmationPageStyles.resendText);
const ResendButton = styled(MuiButton)(() => otpConfirmationPageStyles.resendButton);
const MobileBackground = styled(Box)(() => otpConfirmationPageStyles.mobileBackground);
const MobileBackgroundImg = styled('img')(() => otpConfirmationPageStyles.mobileBackgroundImg);
const MobileGradient = styled(Box)(() => otpConfirmationPageStyles.mobileGradient);
const LoadingSpinner = styled(CircularProgress)(() => otpConfirmationPageStyles.loadingSpinner);

const OTPConfirmationPage: React.FC<OTPConfirmationPageProps> = ({
  onContinue,
  onResendCode,
}) => {
  const { navigateTo } = useNavigation();
  const dispatch = useAppDispatch();
  const { applicationId, phoneNumber, otpId, loading, error } = useAppSelector((state) => state.auth);
  
  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  
  // Mask the phone number to show only last 4 digits
  const maskedPhoneNumber = maskPhoneNumber(phoneNumber);
  
  // Clear error on mount and unmount
  useEffect(() => {
    dispatch(clearError());
    
    // Cleanup: clear error when component unmounts
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    // Clear error when user starts typing
    if (error) {
      dispatch(clearError());
    }

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Only take the last character
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    if (value && index === 3) {
      const otpString = newOtp.join('');
      if (otpString.length === 4 && otpId && applicationId) {
        setTimeout(async () => {
          const result = await dispatch(verifyOTPThunk({
            otpId,
            otp: otpString,
            applicationId,
          }));
          
          if (verifyOTPThunk.fulfilled.match(result)) {
            onContinue?.(otpString);
            navigateTo(ROUTES.WELCOME);
          } else {
            // Error: Stay on page, clear inputs, show error
            setOtp(['', '', '', '']);
            inputRefs.current[0]?.focus();
          }
        }, 100);
      }
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 4);
    const digits = pastedData.split('').filter(char => /^\d$/.test(char));
    
    const newOtp = [...otp];
    digits.forEach((digit, index) => {
      if (index < 4) {
        newOtp[index] = digit;
      }
    });
    setOtp(newOtp);

    // Focus the next empty input or the last input
    const nextEmptyIndex = newOtp.findIndex(val => !val);
    if (nextEmptyIndex !== -1) {
      inputRefs.current[nextEmptyIndex]?.focus();
    } else {
      inputRefs.current[3]?.focus();
    }

    const otpString = newOtp.join('');
    if (otpString.length === 4 && otpId && applicationId) {
      setTimeout(async () => {
        const result = await dispatch(verifyOTPThunk({
          otpId,
          otp: otpString,
          applicationId,
        }));
        
        if (verifyOTPThunk.fulfilled.match(result)) {
          onContinue?.(otpString);
          navigateTo(ROUTES.WELCOME);
        } else {
          // Error: Stay on page, clear inputs, show error
          setOtp(['', '', '', '']);
          inputRefs.current[0]?.focus();
        }
      }, 100);
    }
  };

  const handleContinue = async () => {
    const otpString = otp.join('');
    if (otpString.length === 4 && otpId && applicationId) {
      const result = await dispatch(verifyOTPThunk({
        otpId,
        otp: otpString,
        applicationId,
      }));
      
      if (verifyOTPThunk.fulfilled.match(result)) {
        onContinue?.(otpString);
        navigateTo(ROUTES.WELCOME);
      }
    }
  };

  const handleResendCode = async () => {
    if (applicationId) {
      // Clear error before resending
      dispatch(clearError());
      
      // Clear OTP inputs
      setOtp(['', '', '', '']);
      inputRefs.current[0]?.focus();
      
      // Dispatch resendOTP action using applicationId
      const result = await dispatch(resendOTPThunk({ applicationId }));
      
      if (resendOTPThunk.fulfilled.match(result)) {
        // Call optional callback
        onResendCode?.();
      }
    }
  };

  const isOtpComplete = otp.every(digit => digit !== '');

  return (
    <RootContainer>
      <Navbar />
      
      <MobileGradient />
      
      <ContentContainer>
        {/* Desktop Left Section - Welcome Banner */}
        <WelcomeBanner />

        {/* Right Section with Form */}
        <RightSection>
          <FormContainer>
            <LogoSection>
              <Logo src={centriaLogo} alt="Centria Logo" />
            </LogoSection>

            <FormSection>
              {/* Mobile Welcome Text */}
              <MobileWelcomeText>Welcome to the</MobileWelcomeText>
              
              <MobilePortalTitle>
                Centria Autism Candidate Portal
              </MobilePortalTitle>

              <InstructionText>
                <span>A one-time passcode was sent to </span>
                <PhoneNumber>{maskedPhoneNumber}</PhoneNumber>
              </InstructionText>

              <OTPContainer>
                {otp.map((digit, index) => (
                  <OTPInput
                    key={index}
                    ref={el => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleChange(index, e.target.value)}
                    onKeyDown={e => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    autoFocus={index === 0}
                  />
                ))}
              </OTPContainer>

              {error && (
                <ErrorMessage>
                  {error}
                </ErrorMessage>
              )}

              <ButtonContainer>
                <ContinueButton
                  onClick={handleContinue}
                  disabled={loading || !isOtpComplete}
                >
                  {loading ? (
                    <LoadingSpinner size={20} />
                  ) : (
                    'Continue'
                  )}
                </ContinueButton>

                <ResendSection>
                  <ResendText>Didn't receive SMS?</ResendText>
                  <ResendButton 
                    onClick={handleResendCode}
                    disabled={loading}
                  >
                    {loading ? 'Sending...' : 'Resend Code'}
                  </ResendButton>
                </ResendSection>
              </ButtonContainer>
            </FormSection>
          </FormContainer>
        </RightSection>
      </ContentContainer>

      {/* Mobile Background */}
      <MobileBackground>
        <MobileBackgroundImg src={loginBackground} alt="" />
      </MobileBackground>
    </RootContainer>
  );
};

export default OTPConfirmationPage;


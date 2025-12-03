import React, { useEffect } from 'react';
import { Box, Typography, Button as MuiButton, CircularProgress, Snackbar, Alert } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { useNavigation } from '../../context/NavigationContext';
import { useAppDispatch, useAppSelector } from '../../store/reducers/store';
import { sendOTPThunk, clearError } from '../../store/slices/authSlice';
import { ROUTES } from '../../resources/routes-constants';
import { Navbar, WelcomeBanner } from '@components/index';
import { useToast } from '@hooks/index';
import { LoginPageProps } from './LoginPage.types';
import { loginPageStyles } from './LoginPage.styles';
import { loginBackground, centriaLogo } from '@assets/index';

const RootContainer = styled(Box)(() => loginPageStyles.root);
const ContentContainer = styled(Box)(() => loginPageStyles.contentContainer);
const RightSection = styled(Box)(() => loginPageStyles.rightSection);
const FormContainer = styled(Box)(() => loginPageStyles.formContainer);
const LogoSection = styled(Box)(() => loginPageStyles.logoSection);
const Logo = styled('img')(() => loginPageStyles.logo);
const ContentSection = styled(Box)(() => loginPageStyles.contentSection);
const WelcomeMessage = styled(Typography)(() => loginPageStyles.welcomeMessage);
const Disclaimer = styled(Typography)(() => loginPageStyles.disclaimer);
const PasscodeButton = styled(MuiButton)(() => loginPageStyles.passcodeButton);
const MobileWelcomeText = styled(Typography)(() => loginPageStyles.mobileWelcomeText);
const MobileTitle = styled(Typography)(() => loginPageStyles.mobileTitle);
const MobileBackground = styled(Box)(() => loginPageStyles.mobileBackground);
const MobileBackgroundImg = styled('img')(() => loginPageStyles.mobileBackgroundImg);
const MobileGradient = styled(Box)(() => loginPageStyles.mobileGradient);
const ErrorContainer = styled(Box)(() => loginPageStyles.errorContainer);
const ErrorText = styled(Typography)(() => loginPageStyles.errorText);
const LoadingSpinner = styled(CircularProgress)(() => loginPageStyles.loadingSpinner);

const LoginPage: React.FC<LoginPageProps> = ({ onGetPasscode }) => {
  const { navigateTo, applicationId } = useNavigation();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);
  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleGetPasscode = async () => {
    if (!applicationId) {
      showToast('Application ID is required. Please access this page with a valid application ID in the URL.', 'error');
      return;
    }
    
    const result = await dispatch(sendOTPThunk({ applicationId }));
    
    if (sendOTPThunk.fulfilled.match(result)) {
      if (onGetPasscode) {
        onGetPasscode();
      }
      
      navigateTo(ROUTES.OTP_CONFIRMATION);
    }
  };

  return (
    <RootContainer>
      <Navbar />
      
      {/* Mobile Background Elements */}
      <MobileGradient />
      <MobileBackground>
        <MobileBackgroundImg 
          src={loginBackground} 
          alt="Background decoration"
        />
      </MobileBackground>
      
      <ContentContainer>
        {/* Left Section - Welcome Banner (Desktop Only) */}
        <WelcomeBanner />

        {/* Right Section - Login Form */}
        <RightSection>
          <FormContainer>
            <LogoSection>
              <Logo 
                src={centriaLogo} 
                alt="Centria Autism Logo"
              />
            </LogoSection>

            <ContentSection>
              {/* Mobile Welcome Text and Title */}
              <MobileWelcomeText>Welcome to the</MobileWelcomeText>
              <MobileTitle>Centria Autism Candidate Portal</MobileTitle>
              
              <WelcomeMessage>
                We're excited to have you! To securely access your profile, please request a{' '}
                <span className="bold">one-time passcode</span> below.
              </WelcomeMessage>

              <Disclaimer>
                By clicking <span className="bold">Get One-Time Passcode</span>, you agree to receive 
                a one-time passcode via Centria Autism to securely access the Centria Candidate Portal. 
                Standard message and data rates may apply.
              </Disclaimer>

              {error && (
                <ErrorContainer>
                  <ErrorText>
                    {error}
                  </ErrorText>
                </ErrorContainer>
              )}

              <PasscodeButton 
                variant="contained" 
                onClick={handleGetPasscode}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoadingSpinner size={20} />
                    Sending...
                  </>
                ) : (
                  'Get One-Time Passcode'
                )}
              </PasscodeButton>
            </ContentSection>
          </FormContainer>
        </RightSection>
      </ContentContainer>

      {/* Toast Notification */}
      <Snackbar
        open={toast.open}
        autoHideDuration={6000}
        onClose={hideToast}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={hideToast} severity={toast.severity} sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </RootContainer>
  );
};

export default LoginPage;

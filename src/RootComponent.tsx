import React, { lazy, Suspense, useEffect, useState, useTransition } from 'react'
import { BrowserRouter as Router, Route, Routes, useParams, useSearchParams } from 'react-router'
import { NavigationProvider, useNavigation } from './context/NavigationContext'
import Onboarding from './pages/Onboarding'
import { ROUTES } from './resources/routes-constants'
import { useAppDispatch } from '@store/reducers/store'
import { setGlobalLoading } from '@store/slices/uiSlice'
import './styles/main.css'

// Lazy load all pages for code splitting
const LoginPage = lazy(() => import('./pages/Login/LoginPage'))
const OTPConfirmationPage = lazy(() => import('./pages/OTPConfirmation/OTPConfirmationPage'))
const WelcomeScreenPage = lazy(() => import('./pages/WelcomeScreen/WelcomeScreenPage'))
const PersonalDetailsPage = lazy(() => import('./pages/PersonalDetails/PersonalDetailsPage'))
const EmploymentPreferencesPage = lazy(() => import('./pages/EmploymentPreferences/EmploymentPreferencesPage'))
const ConfirmAvailabilityPage = lazy(() => import('./pages/ConfirmAvailability/ConfirmAvailabilityPage'))
const CertificationsDocumentationPage = lazy(() => import('./pages/CertificationsDocumentation/CertificationsDocumentationPage'))
const SubmissionSuccessPage = lazy(() => import('./pages/SubmissionSuccess/SubmissionSuccessPage'))
const NotFoundPage = lazy(() => import('./pages/NotFound/NotFoundPage'))

const CandidatePortal: React.FC = () => {
    const { applicationId: pathApplicationId } = useParams<{ applicationId: string }>();
    const [searchParams] = useSearchParams();
    
    // Get applicationId from URL path params or query params (query params take precedence)
    const applicationId = searchParams.get('applicationId') || pathApplicationId;
    
    return (
        <NavigationProvider applicationId={applicationId}>
            <CandidatePortalContent />
        </NavigationProvider>
    );
};

const CandidatePortalContent: React.FC = () => {
    const { currentPage } = useNavigation();
    const dispatch = useAppDispatch();
    const [displayPage, setDisplayPage] = useState(currentPage);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        if (currentPage !== displayPage) {
            dispatch(setGlobalLoading(true));
            
            startTransition(() => {
                setDisplayPage(currentPage);
            });
        }
    }, [currentPage, displayPage, dispatch]);

    useEffect(() => {
        if (!isPending) {
            dispatch(setGlobalLoading(false));
        }
    }, [isPending, dispatch]);

    const renderPage = () => {
        switch (displayPage) {
            case ROUTES.LOGIN:
                return <LoginPage />;
            case ROUTES.OTP_CONFIRMATION:
                return <OTPConfirmationPage />;
            case ROUTES.WELCOME:
                return <WelcomeScreenPage />;
            case ROUTES.PERSONAL_DETAILS:
                return <PersonalDetailsPage />;
            case ROUTES.EMPLOYMENT_PREFERENCES:
                return <EmploymentPreferencesPage />;
            case ROUTES.CONFIRM_AVAILABILITY:
                return <ConfirmAvailabilityPage />;
            case ROUTES.CERTIFICATIONS_DOCUMENTATION:
                return <CertificationsDocumentationPage />;
            case ROUTES.SUBMISSION_SUCCESS:
                return <SubmissionSuccessPage />;
            default:
                return <LoginPage />;
        }
    };

    return (
        <Suspense fallback={null}>
            {renderPage()}
        </Suspense>
    );
};

const RootComponent: React.FC = () => {
    return (
        <Router>
            <Suspense fallback={null}>
                <Routes>
                    <Route path="/application/:applicationId" element={<CandidatePortal />} />
                    <Route path="/" element={<CandidatePortal />} />
                    <Route path={ROUTES.ONBOARDING_ROUTE} element={<Onboarding />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </Suspense>
        </Router>
    )
}

export default RootComponent

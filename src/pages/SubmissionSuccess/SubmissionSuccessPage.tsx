import React from 'react';
import { Box, Typography, CheckCircleOutline } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { Navbar } from '@components/index';
import { submissionSuccessPageStyles } from './SubmissionSuccessPage.styles';

const Root = styled(Box)(() => submissionSuccessPageStyles.root);
const Container = styled(Box)(() => submissionSuccessPageStyles.container);
const MainBoard = styled(Box)(() => submissionSuccessPageStyles.mainBoard);
const ImageSection = styled(Box)(() => submissionSuccessPageStyles.imageSection);
const IconButton = styled(Box)(() => submissionSuccessPageStyles.iconButton);
const ThankYouText = styled(Typography)(() => submissionSuccessPageStyles.thankYouText);
const ContentSection = styled(Box)(() => submissionSuccessPageStyles.contentSection);
const Heading = styled(Typography)(() => submissionSuccessPageStyles.heading);
const Message = styled(Typography)(() => submissionSuccessPageStyles.message);

const SubmissionSuccessPage: React.FC = () => {
  return (
    <Root>
      <Navbar />
      <Container>
        <MainBoard>
          <ImageSection>
            <IconButton>
              <CheckCircleOutline sx={submissionSuccessPageStyles.checkIcon} />
            </IconButton>
            <ThankYouText>Thank you</ThankYouText>
          </ImageSection>
          <ContentSection>
            <Heading>You're all set!</Heading>
            <Message>
              We have everything we need from you at this time. Our team is now reviewing your
              information and will be in touch with you with next steps.
            </Message>
          </ContentSection>
        </MainBoard>
      </Container>
    </Root>
  );
};

export default SubmissionSuccessPage;

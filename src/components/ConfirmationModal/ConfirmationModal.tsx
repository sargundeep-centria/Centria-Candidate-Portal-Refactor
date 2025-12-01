import React from 'react';
import { Box, Typography, Modal } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { ConfirmationModalProps } from './ConfirmationModal.types';
import { confirmationModalStyles } from './ConfirmationModal.styles';

const ModalContainer = styled(Box)(() => confirmationModalStyles.modalContainer);
const Header = styled(Box)(() => confirmationModalStyles.header);
const Title = styled(Typography)(() => confirmationModalStyles.title);
const Content = styled(Box)(() => confirmationModalStyles.content);
const Message = styled(Typography)(() => confirmationModalStyles.message);
const Question = styled(Typography)(() => confirmationModalStyles.question);
const Footer = styled(Box)(() => confirmationModalStyles.footer);

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  open,
  onClose,
  onConfirm,
  title = 'Confirmation Required',
  message = 'Please make sure all the information is complete before proceeding. You are about to submit this form to Centria Healthcare, and any missing or incorrect details may delay the Recruitment process.',
  confirmButtonText = 'Yes',
  cancelButtonText = 'Continue editing',
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={confirmationModalStyles.backdrop}
    >
      <ModalContainer>
        <Header>
          <Title>{title}</Title>
        </Header>
        <Content>
          <Message>{message}</Message>
          <Question>Do you want to continue?</Question>
        </Content>
        <Footer>
          <Box
            component="button"
            onClick={onClose}
            sx={confirmationModalStyles.cancelButton}
          >
            {cancelButtonText}
          </Box>
          <Box
            component="button"
            onClick={onConfirm}
            sx={confirmationModalStyles.confirmButton}
          >
            {confirmButtonText}
          </Box>
        </Footer>
      </ModalContainer>
    </Modal>
  );
};

export default ConfirmationModal;

export const wizardProgressStepperStyles = {
  container: {
    padding: '24px 60px',
    '@media (max-width: 1024px)': {
      padding: '16px 24px',
      overflowX: 'auto' as const,
    },
  },
  stepper: {
    backgroundColor: 'rgba(245, 250, 250, 0.97)',
    borderRadius: '16px',
    padding: '12px 40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '@media (max-width: 1024px)': {
      justifyContent: 'flex-start',
    },
  },
  stepperInner: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center',
  },
  stepItem: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center',
    flexShrink: 0,
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
    '&:hover': {
      opacity: 0.8,
    },
  },
  checkIcon: {
    width: '40px',
    height: '40px',
    color: '#28a745',
  },
  stepNumber: {
    width: '40px',
    height: '40px',
    backgroundColor: '#28a745',
    borderRadius: '50px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontFamily: "'Mulish', sans-serif",
    fontWeight: 700,
    fontSize: '18px',
    color: '#ffffff',
    lineHeight: 1.2,
  },
  stepLabel: {
    fontFamily: "'Mulish', sans-serif",
    fontWeight: 400,
    fontSize: '18px',
    color: '#001329',
    lineHeight: 1.2,
    whiteSpace: 'nowrap' as const,
  },
  divider: {
    width: '60px',
    height: '0px',
    borderTop: '1px solid #c5c5c5',
  },
};

export const buttonStyles = {
  base: {
    fontFamily: "'Mulish', sans-serif",
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: 1.2,
    textTransform: 'none' as const,
    borderRadius: '30px',
    padding: '8px 16px',
    height: '40px',
    minWidth: '250px',
    transition: 'all 0.3s ease',
  },
  primary: {
    backgroundColor: 'var(--color-primary-p300)',
    color: 'var(--color-white-w50)',
    '&:hover': {
      backgroundColor: '#004494',
    },
  },
  secondary: {
    backgroundColor: 'var(--color-white-w50)',
    color: 'var(--color-primary-p300)',
    border: '1px solid var(--color-primary-p300)',
    '&:hover': {
      backgroundColor: 'rgba(0, 87, 184, 0.05)',
    },
  },
  outlined: {
    backgroundColor: 'transparent',
    color: 'var(--color-primary-p300)',
    border: '1px solid var(--color-primary-p300)',
    '&:hover': {
      backgroundColor: 'rgba(0, 87, 184, 0.05)',
    },
  },
  fullWidth: {
    width: '100%',
  },
};

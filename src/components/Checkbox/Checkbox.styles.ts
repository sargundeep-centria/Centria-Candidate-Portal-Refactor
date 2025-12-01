export const checkboxStyles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    cursor: 'pointer',
  },
  containerDisabled: {
    cursor: 'not-allowed',
    opacity: 0.5,
  },
  checkbox: {
    width: '16px',
    height: '16px',
    border: '1px solid #707070',
    borderRadius: '1px',
    backgroundColor: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'all 0.2s ease',
  },
  checkboxChecked: {
    backgroundColor: '#0057b8',
    borderColor: '#0057b8',
  },
  checkIcon: {
    width: '12px',
    height: '12px',
    color: '#ffffff',
  },
  label: {
    fontFamily: "'Mulish', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    color: '#2b3b4d',
    lineHeight: 1.2,
    userSelect: 'none' as const,
  },
};

export const toggleStyles = {
  container: {
    position: 'relative' as const,
    width: '32px',
    height: '17.3px',
    cursor: 'pointer',
  },
  containerDisabled: {
    cursor: 'not-allowed',
    opacity: 0.5,
  },
  track: {
    position: 'absolute' as const,
    width: '32px',
    height: '12px',
    top: '2.67px',
    left: 0,
    backgroundColor: '#e0e0e0',
    borderRadius: '6px',
    transition: 'background-color 0.2s ease',
  },
  trackChecked: {
    backgroundColor: '#28a745',
  },
  thumb: {
    position: 'absolute' as const,
    width: '15.27px',
    height: '15.27px',
    top: 0,
    left: 0,
    backgroundColor: '#ffffff',
    borderRadius: '50%',
    boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.3)',
    transition: 'transform 0.2s ease',
  },
  thumbChecked: {
    transform: 'translateX(16.73px)',
  },
};

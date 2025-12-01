export const dateDisplayStyles = {
  container: {
    position: 'relative' as const,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column' as const,
    flexWrap: 'nowrap' as const,
  },
  text: {
    color: 'var(--orange)',
    fontSize: '1.1rem',
    fontWeight: 500,
    textAlign: 'center' as const,
    '@media (max-width: 600px)': {
      fontSize: '1rem',
    },
  },
};

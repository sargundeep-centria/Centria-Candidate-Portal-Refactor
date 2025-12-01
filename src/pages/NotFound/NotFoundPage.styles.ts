export const notFoundPageStyles = {
  root: {
    fontFamily: "'Mulish', sans-serif",
    padding: '40px 20px',
    textAlign: 'center' as const,
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: '48px',
    fontWeight: 600,
    color: '#2b3b4d',
    marginBottom: '20px',
  },
  homeLink: {
    fontSize: '18px',
    color: '#0057b8',
    cursor: 'pointer',
    textDecoration: 'underline',
    '&:hover': {
      color: '#004494',
    },
  },
};

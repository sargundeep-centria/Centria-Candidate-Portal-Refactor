export const wizardTopBarStyles = {
  container: {
    backgroundColor: '#f5fafa',
    borderBottom: '1px solid #e6eef8',
    width: '100%',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'flex-start',
    justifyContent: 'center',
    height: '71px',
    paddingLeft: '24px',
    flexShrink: 0,
  },
  innerContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    width: '100%',
    paddingRight: '12px',
    flex: '1 0 0',
  },
  chevronIcon: {
    width: '24px',
    height: '24px',
    color: '#6b7683',
    flexShrink: 0,
  },
};

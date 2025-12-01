export const inputFieldStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '5px',
    width: '100%',
  },
  labelContainer: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '4px',
    alignItems: 'flex-start',
    paddingLeft: '4px',
    lineHeight: 1.2,
  },
  asterisk: {
    fontFamily: "'Mulish', sans-serif",
    fontWeight: 700,
    fontSize: '14px',
    color: '#bf4e52',
    lineHeight: 1.2,
  },
  label: {
    fontFamily: "'Mulish', sans-serif",
    fontWeight: 400,
    fontSize: '14px',
    color: '#2b3b4d',
    lineHeight: 1.2,
    flex: '1 0 0',
  },
  textField: {
    '& .MuiOutlinedInput-root': {
      fontFamily: "'Mulish', sans-serif",
      fontWeight: 400,
      fontSize: '16px',
      color: '#2b3b4d',
      lineHeight: 1.2,
      borderRadius: '4px',
      minHeight: '40px',
      '& fieldset': {
        borderColor: '#969ea7',
      },
      '&:hover fieldset': {
        borderColor: '#0057b8',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#0057b8',
        borderWidth: '1px',
      },
      '&.Mui-error fieldset': {
        borderColor: '#bf4e52',
      },
    },
    '& .MuiOutlinedInput-input': {
      padding: '8px 16px',
    },
  },
  errorText: {
    fontFamily: "'Mulish', sans-serif",
    fontWeight: 400,
    fontSize: '12px',
    color: '#bf4e52',
    lineHeight: 1.2,
    marginTop: '4px',
  },
};

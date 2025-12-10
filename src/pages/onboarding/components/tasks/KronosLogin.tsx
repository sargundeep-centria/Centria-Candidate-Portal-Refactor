import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Link, Paper } from '@mui/material';
import { useOnboardingContext } from '../../context/OnboardingContext';

export default function KronosLogin() {
  const { dispatch } = useOnboardingContext();
  const [kronosId, setKronosId] = useState('2569319');
  const [password, setPassword] = useState('**********');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Move to next step or complete deck
       // For mock purposes: 
       dispatch({ type: 'COMPLETE_DECK', payload: 'deck1' });
    }, 1500);
  };

  return (
    <Box sx={{ 
      flex: 1, 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      p: 4 
    }}>
      <Box sx={{ maxWidth: 400, width: '100%', textAlign: 'left' }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Kronos ID Password
        </Typography>

        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box>
            <Typography variant="caption" color="error" sx={{ ml: 0.5 }}>*</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}> Username (7-digit Kronos ID)</Typography>
            <TextField
              fullWidth
              size="small"
              value={kronosId}
              onChange={(e) => setKronosId(e.target.value)}
              sx={{ mt: 0.5 }}
            />
          </Box>

          <Box>
            <Typography variant="caption" color="error" sx={{ ml: 0.5 }}>*</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}> Password</Typography>
            <TextField
              fullWidth
              size="small"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mt: 0.5 }}
            />
          </Box>

          <Link href="#" underline="hover" sx={{ fontSize: '0.875rem', mt: 1 }}>
            Forgot Password?
          </Link>
          
          <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
            (must be 12 characters, 1 capital, 1 special, no 'Centria')
          </Typography>

          <Button 
            variant="contained" 
            disableElevation
            fullWidth
            onClick={handleLogin}
            disabled={loading}
            sx={{ 
              mt: 2,
              bgcolor: '#9e9e9e', // Grey button as shown in design before active
              '&:hover': { bgcolor: '#757575' },
              textTransform: 'none',
              borderRadius: 20,
              py: 1
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

import { Box, Button, Card, Typography } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router';
import { DayState } from './types';

/**
 * Displays a summary of opening hours based on user input.
 * Only shows days that are open with valid opening/closing times.
 */
const Summary: React.FC = () => {
  const navigate = useNavigate();
  const openingHours: Record<string, DayState> = JSON.parse(sessionStorage.getItem('openingHours') || '{}');

  const validDays = Object.entries(openingHours).filter(([, { isOpen, open, close }]) => isOpen && open && close);

  return (
    <Box display="flex" flexDirection="column" alignItems="center" mt={4}>
      <Card sx={{ p: 3, width: '50%', textAlign: 'center', boxShadow: 0 }}>
        <Typography variant="h5" gutterBottom>
          Opening Hours Summary
        </Typography>

        {validDays.length > 0 ? (
          validDays.map(([day, { open, close }]) => (
            <Typography key={day}>
              <strong>{day}:</strong> {open} - {close}
            </Typography>
          ))
        ) : (
          <Typography color="textSecondary">No opening hours set.</Typography>
        )}

        <Box mt={2}>
          <Button variant="contained" color="primary" onClick={() => navigate('/')}>
            Edit
          </Button>
        </Box>
      </Card>
    </Box>
  );
};

export default Summary;

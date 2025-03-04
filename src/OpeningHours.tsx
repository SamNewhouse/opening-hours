import { Box, Button, Card, Checkbox, FormControlLabel, Typography } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import * as Hours from './openingHoursUtils';
import { DayState, OpeningHoursState } from './types';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const OpeningHours: React.FC = () => {
  const navigate = useNavigate();
  const [openingHours, setOpeningHours] = useState<OpeningHoursState>(Hours.getOpeningHours(days));
  const [error, setError] = useState(false);
  const [openPicker, setOpenPicker] = useState<Record<string, boolean>>({});

  const handleCheckboxChange = (day: string) => {
    setOpeningHours((prev) => Hours.toggleDay(prev, day));
  };

  const handleTimeChange = (day: string, type: 'open' | 'close', value: dayjs.Dayjs | null) => {
    if (value) {
      setOpeningHours((prev) => Hours.updateTime(prev, day, type, value.format('HH:mm')));
    }
  };

  const togglePicker = (key: string, isOpen: boolean) => {
    setOpenPicker({ ...openPicker, [key]: isOpen });
  };

  const handleSave = () => {
    if (!Hours.validateOpeningHours(openingHours)) {
      setError(true);
      return;
    }

    setError(false);
    Hours.saveOpeningHours(openingHours);
    navigate('/summary');
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box display="flex" flexDirection="column" alignItems="center" m={4}>
        <Card sx={{ p: 3, maxWidth: 800, width: '100%', boxShadow: 0 }}>
          {days.map((day) => (
            <Box key={day} display="flex" alignItems="center" gap={2} mb={1} py={2} px={2.5} sx={{ border: 1, borderColor: 'grey.300' }}>
              <FormControlLabel control={<Checkbox checked={openingHours[day].isOpen} color="success" onChange={() => handleCheckboxChange(day)} />} sx={{ minWidth: 150, flexGrow: 1 }} label={day} />
              {openingHours[day].isOpen &&
                ['open', 'close'].map((type) => {
                  const key = `${day}-${type}`;
                  return (
                    <TimePicker
                      key={type}
                      open={!!openPicker[key]}
                      onClose={() => togglePicker(key, false)}
                      onOpen={() => togglePicker(key, true)}
                      value={openingHours[day][type as 'open' | 'close'] ? dayjs(openingHours[day][type as 'open' | 'close'], 'HH:mm') : null}
                      onChange={(value) => handleTimeChange(day, type as 'open' | 'close', value)}
                      label={type.charAt(0).toUpperCase() + type.slice(1)}
                      minutesStep={5}
                      ampm={false}
                      skipDisabled
                      minTime={type === 'close' && openingHours[day].open ? dayjs(openingHours[day].open, 'HH:mm') : dayjs('06:00', 'HH:mm')}
                      maxTime={dayjs('20:00', 'HH:mm')}
                      slotProps={{
                        textField: {
                          error: error && !openingHours[day][type as keyof Pick<DayState, 'open' | 'close'>],
                          fullWidth: true,
                          inputProps: {
                            readOnly: true,
                            onClick: () => togglePicker(key, true),
                            placeholder: '',
                          },
                        },
                      }}
                    />
                  );
                })}
            </Box>
          ))}

          {error && (
            <Typography color="error" textAlign="center" mt={2}>
              Please enter both opening and closing times for all selected days.
            </Typography>
          )}

          <Box display="flex" justifyContent="right" mt={2}>
            <Button variant="contained" color="success" onClick={handleSave}>
              Save Changes
            </Button>
          </Box>
        </Card>
      </Box>
    </LocalizationProvider>
  );
};

export default OpeningHours;

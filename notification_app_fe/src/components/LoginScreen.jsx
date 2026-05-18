import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  CircularProgress,
  Avatar,
  CardActionArea,
  Alert,
} from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import axios from 'axios';

// Static fallback in case backend is loading or unreachable initially
const FALLBACK_STUDENTS = [
  { id: 1, rollNo: 'CS2021001', name: 'Raj Kumar', email: 'student1@example.com' },
  { id: 2, rollNo: 'CS2021002', name: 'Priya Singh', email: 'student2@example.com' },
  { id: 3, rollNo: 'CS2021003', name: 'Amit Patel', email: 'student3@example.com' },
];

function LoginScreen({ onLoginSuccess }) {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:3000/api/auth/students');
        if (response.data.success && response.data.students.length > 0) {
          setStudents(response.data.students);
          setSelectedStudent(response.data.students[0]);
        } else {
          setStudents(FALLBACK_STUDENTS);
          setSelectedStudent(FALLBACK_STUDENTS[0]);
        }
      } catch (err) {
        console.error('Failed to fetch students, using fallbacks', err);
        setStudents(FALLBACK_STUDENTS);
        setSelectedStudent(FALLBACK_STUDENTS[0]);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleLogin = async () => {
    if (!selectedStudent) return;

    try {
      setSubmitting(true);
      setError(null);
      
      const response = await axios.post('http://localhost:3000/api/auth/login', {
        rollNo: selectedStudent.rollNo,
      });

      if (response.data.success) {
        const { token, student } = response.data;
        localStorage.setItem('authToken', token);
        localStorage.setItem('studentName', student.name);
        localStorage.setItem('studentRoll', student.rollNo);
        localStorage.setItem('studentEmail', student.email);
        onLoginSuccess();
      }
    } catch (err) {
      console.error('Login error', err);
      setError(err.response?.data?.error || 'Authentication failed. Make sure the backend server is running.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        sx={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
          color: '#ffffff',
        }}
      >
        <CircularProgress size={50} sx={{ color: '#6366f1', mb: 2 }} />
        <Typography variant="h6" sx={{ fontFamily: 'Outfit, sans-serif', fontWeight: 500 }}>
          Initializing Portal...
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
        py: 4,
        px: 2,
      }}
    >
      <Paper
        elevation={24}
        sx={{
          maxWidth: 680,
          width: '100%',
          p: { xs: 3, md: 5 },
          borderRadius: 6,
          background: 'rgba(30, 41, 59, 0.7)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          color: '#ffffff',
        }}
      >
        {/* Header Icon */}
        <Box display="flex" justifyContent="center" mb={2}>
          <Box
            sx={{
              p: 2,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)',
            }}
          >
            <NotificationsActiveIcon sx={{ fontSize: 36, color: '#ffffff' }} />
          </Box>
        </Box>

        {/* Title */}
        <Typography
          variant="h4"
          align="center"
          sx={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            mb: 1,
            background: 'linear-gradient(to right, #a5b4fc, #818cf8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Campus Notification Portal
        </Typography>

        <Typography
          variant="body1"
          align="center"
          sx={{
            fontFamily: 'Outfit, sans-serif',
            color: '#94a3b8',
            mb: 4,
            fontWeight: 300,
          }}
        >
          Select a student profile to login and view custom dashboard
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* Profiles Grid */}
        <Grid container spacing={3} mb={4}>
          {students.map((student) => {
            const isSelected = selectedStudent?.id === student.id;
            return (
              <Grid item xs={12} sm={4} key={student.id}>
                <Paper
                  sx={{
                    borderRadius: 4,
                    overflow: 'hidden',
                    border: '2px solid',
                    borderColor: isSelected ? '#6366f1' : 'transparent',
                    background: isSelected ? 'rgba(99, 102, 241, 0.15)' : 'rgba(15, 23, 42, 0.4)',
                    boxShadow: isSelected ? '0 0 20px rgba(99, 102, 241, 0.2)' : 'none',
                    transition: 'all 0.3s ease',
                    transform: isSelected ? 'scale(1.03)' : 'none',
                    '&:hover': {
                      background: isSelected ? 'rgba(99, 102, 241, 0.2)' : 'rgba(15, 23, 42, 0.6)',
                      transform: 'translateY(-4px) scale(1.02)',
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => setSelectedStudent(student)}
                    sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                  >
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        bgcolor: isSelected ? '#6366f1' : '#334155',
                        mb: 2,
                        boxShadow: isSelected ? '0 0 10px rgba(99, 102, 241, 0.4)' : 'none',
                      }}
                    >
                      <AccountCircleIcon sx={{ fontSize: 36, color: '#ffffff' }} />
                    </Avatar>

                    <Typography
                      variant="h6"
                      align="center"
                      noWrap
                      sx={{
                        fontFamily: 'Outfit, sans-serif',
                        fontWeight: 600,
                        fontSize: '1rem',
                        color: isSelected ? '#ffffff' : '#cbd5e1',
                        mb: 0.5,
                        width: '100%',
                      }}
                    >
                      {student.name}
                    </Typography>

                    <Typography
                      variant="caption"
                      align="center"
                      sx={{
                        fontFamily: 'Outfit, sans-serif',
                        color: isSelected ? '#a5b4fc' : '#64748b',
                        fontWeight: 500,
                      }}
                    >
                      {student.rollNo}
                    </Typography>
                  </CardActionArea>
                </Paper>
              </Grid>
            );
          })}
        </Grid>

        {/* Login Button */}
        <Button
          fullWidth
          variant="contained"
          disabled={submitting}
          onClick={handleLogin}
          sx={{
            py: 1.8,
            borderRadius: 3.5,
            fontSize: '1.05rem',
            fontWeight: 700,
            fontFamily: 'Outfit, sans-serif',
            textTransform: 'none',
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            boxShadow: '0 10px 20px -10px rgba(99, 102, 241, 0.5)',
            transition: 'all 0.3s ease',
            '&:hover': {
              background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)',
              boxShadow: '0 15px 25px -10px rgba(99, 102, 241, 0.6)',
            },
          }}
        >
          {submitting ? 'Authenticating...' : `Enter Portal as ${selectedStudent?.name || 'Student'}`}
        </Button>
      </Paper>
    </Box>
  );
}

export default LoginScreen;

/**
 * Main App Component
 * Application entry point with routing
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, Box, AppBar, Toolbar, Typography } from '@mui/material';
import DashboardPage from './pages/DashboardPage';

/**
 * App Component
 */
function App() {
  return (
    <>
      <CssBaseline />
      <Router>
        {/* Header */}
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              📬 Notification System
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
          </Routes>
        </Box>
      </Router>
    </>
  );
}

export default App;

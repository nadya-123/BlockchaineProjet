import React from 'react';
import { Container, Box, Paper } from '@mui/material';
import Navbar from './Navbar';

function Layout({ children }) {
  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
          {children}
        </Paper>
      </Container>
    </Box>
  );
}

export default Layout;
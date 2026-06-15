import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';

function Navbar() {
  return (
    <AppBar position="static" sx={{ background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)' }}>
      <Toolbar>
        <AccountBalanceIcon sx={{ mr: 2, fontSize: 30 }} />
        <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          dApp - TP3 Blockchain
        </Typography>
        <Button 
          color="inherit" 
          component={Link} 
          to="/"
          startIcon={<HomeIcon />}
          sx={{ 
            '&:hover': { 
              backgroundColor: 'rgba(255,255,255,0.2)',
              transform: 'scale(1.05)',
              transition: 'all 0.3s'
            } 
          }}
        >
          Accueil
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
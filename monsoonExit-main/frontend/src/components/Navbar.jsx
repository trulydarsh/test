import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ bgcolor: '#8e24aa' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          BlogApp
        </Typography>
        <Box>
          <Button component={Link} to="/" color="inherit">
            HOME
          </Button>
          <Button component={Link} to="/add" color="inherit">
            ADD
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

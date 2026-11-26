import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import HomeIcon from '@mui/icons-material/Home';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { NavLink } from 'react-router-dom';

export function Header() {
  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#c8102e', mb: 3 }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <RestaurantIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, fontSize: 30 }} />
          <Typography
            variant="h5"
            noWrap
            component={NavLink}
            to="/"
            sx={{
              mr: 4,
              display: 'flex',
              fontWeight: 800,
              letterSpacing: '.1rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            KFCMac
          </Typography>

          <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
            <Button
              component={NavLink}
              to="/"
              startIcon={<HomeIcon />}
              sx={{
                color: 'white',
                '&.active': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
              }}
            >
              Inicio
            </Button>
            <Button
              component={NavLink}
              to="/implementacion"
              startIcon={<ReceiptLongIcon />}
              sx={{
                color: 'white',
                '&.active': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
              }}
            >
              Gestión de Pedidos
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;

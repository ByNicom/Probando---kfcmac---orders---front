import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Chip,
  Divider,
  Button,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';
import EmailIcon from '@mui/icons-material/Email';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import HubIcon from '@mui/icons-material/Hub';
import { useNavigate } from 'react-router-dom';

export function HomeContainer() {
  const navigate = useNavigate();

  return (
    <div className="container py-4">
      <div className="row g-4">
        {/* Banner de Presentación */}
        <div className="col-12">
          <Card elevation={2} sx={{ p: 3, borderRadius: 3, background: 'linear-gradient(135deg, #fff5f5 0%, #fff 100%)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <HubIcon color="error" sx={{ fontSize: 40 }} />
              <div>
                <Typography variant="h4" fontWeight="bold" color="error.main">
                  Taller Frontend & BFF - KFCMac
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                  Arquitectura desacoplada con React 19 + Material UI + NestJS BFF + Mockoon
                </Typography>
              </div>
            </Box>
            <Typography variant="body1" paragraph>
              Este proyecto implementa una Single Page Application (SPA) para la gestión y toma de órdenes
              de comida rápida del cliente KFCMac. La aplicación consume exclusivamente los endpoints expuestos
              por el <strong>Backend for Frontend (BFF) en NestJS (puerto 3000)</strong>, el cual a su vez consulta,
              mapea y normaliza los datos provenientes de <strong>Mockoon (puerto 3001)</strong>.
            </Typography>
            <Button
              variant="contained"
              color="error"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate('/implementacion')}
            >
              Ir al Módulo de Pedidos
            </Button>
          </Card>
        </div>

        {/* Detalles de Arquitectura */}
        <div className="col-12 col-md-6">
          <Card elevation={2} sx={{ height: '100%', borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom color="primary">
                Componentes de la Arquitectura
              </Typography>
              <Divider sx={{ my: 1.5 }} />
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">1. Capa Frontend (React 19 + MUI + Bootstrap Grid)</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Estructura Container / Presentational con Context API (Provider Pattern) para el estado global y React Router.
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">2. Capa BFF (NestJS v12 en puerto 3000)</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Controlador REST, DTOs y Mappers limpios con tolerancia a fallos y fallback seguro.
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">3. API Simulada (Mockoon en puerto 3001)</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Servicio mock que expone las rutas REST con soporte de CORS y reglas de validación.
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </div>

        {/* Identificación de Integrantes */}
        <div className="col-12 col-md-6">
          <Card elevation={2} sx={{ height: '100%', borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom color="secondary">
                Integrantes del Proyecto
              </Typography>
              <Divider sx={{ my: 1.5 }} />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, bgcolor: '#fbfbfb', borderRadius: 2 }}>
                <Avatar sx={{ bgcolor: '#c8102e', width: 56, height: 56 }}>
                  <PersonIcon sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold">
                    Nicolás
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, my: 0.5, flexWrap: 'wrap' }}>
                    <Chip size="small" icon={<SchoolIcon />} label="Estudiante USM" color="primary" variant="outlined" />
                    <Chip size="small" icon={<EmailIcon />} label="Desarrollador FullStack" variant="outlined" />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Taller Práctico de Frontend y Arquitectura BFF
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default HomeContainer;

import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Snackbar, Alert } from '@mui/material';
import Header from './layouts/Header';
import HomeContainer from './containers/HomeContainer';
import ImplementationContainer from './containers/ImplementationContainer';
import PedidosContext from './providers/context';

export function AppContent() {
  const { feedback, cerrarMensaje } = useContext(PedidosContext);

  return (
    <div className="min-vh-100 bg-light">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomeContainer />} />
          <Route path="/implementacion" element={<ImplementationContainer />} />
        </Routes>
      </main>

      {/* Toast / Snackbar global para feedback de usuario */}
      <Snackbar
        open={feedback.open}
        autoHideDuration={4000}
        onClose={cerrarMensaje}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={cerrarMensaje} severity={feedback.severity} variant="filled" sx={{ width: '100%' }}>
          {feedback.message}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default AppContent;

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import PedidosProvider from './providers/PedidosProvider';
import AppContent from './AppContent';

export function App() {
  return (
    <BrowserRouter>
      <PedidosProvider>
        <AppContent />
      </PedidosProvider>
    </BrowserRouter>
  );
}

export default App;

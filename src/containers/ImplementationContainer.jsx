import React from 'react';
import PedidosForm from '../components/PedidosForm';
import PedidosTable from '../components/PedidosTable';

export function ImplementationContainer() {
  return (
    <div className="container py-3">
      {/* Sistema de Grillas de Bootstrap: Izquierda Formulario, Derecha Tabla */}
      <div className="row g-4">
        {/* Columna Izquierda: Ingresar Pedido */}
        <div className="col-12 col-lg-5">
          <PedidosForm />
        </div>

        {/* Columna Derecha: Mostrar Pedidos */}
        <div className="col-12 col-lg-7">
          <PedidosTable />
        </div>
      </div>
    </div>
  );
}

export default ImplementationContainer;

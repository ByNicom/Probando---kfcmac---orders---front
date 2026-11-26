import React, { useState, useEffect, useCallback } from 'react';
import PedidosContext from './context';
import { bffService } from '../services/bffService';

export function PedidosProvider({ children }) {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState({ open: false, message: '', severity: 'info' });

  const mostrarMensaje = (message, severity = 'info') => {
    setFeedback({ open: true, message, severity });
  };

  const cerrarMensaje = () => {
    setFeedback((prev) => ({ ...prev, open: false }));
  };

  // Carga inicial y refresco desde el BFF
  const cargarPedidos = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await bffService.getPedidos();
      setPedidos(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error al cargar pedidos:', err);
      setError(err.message);
      mostrarMensaje(`Error al cargar datos desde BFF: ${err.message}`, 'error');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarPedidos();
  }, [cargarPedidos]);

  // Crear pedido mediante el contexto global
  const crearPedido = async (nuevoPedido) => {
    setCargando(true);
    try {
      const guardado = await bffService.createPedido(nuevoPedido);
      // Actualizar estado local inmediatamente con el objeto devuelto o formateado
      const pedidoAgregado = {
        id: guardado?.id || Date.now(),
        nombreCliente: nuevoPedido.nombreCliente,
        tipoPedido: nuevoPedido.tipoPedido,
        total: Number(nuevoPedido.total),
        medioPago: nuevoPedido.medioPago,
        ...guardado,
      };
      setPedidos((prev) => [...prev, pedidoAgregado]);
      mostrarMensaje('¡Pedido registrado con éxito!', 'success');
      return pedidoAgregado;
    } catch (err) {
      console.error('Error al registrar pedido:', err);
      mostrarMensaje(`Error al guardar: ${err.message}`, 'error');
      throw err;
    } finally {
      setCargando(false);
    }
  };

  // Eliminar pedido mediante el contexto global
  const eliminarPedido = async (id) => {
    setCargando(true);
    try {
      await bffService.deletePedido(id);
      setPedidos((prev) => prev.filter((p) => String(p.id) !== String(id)));
      mostrarMensaje('Pedido eliminado correctamente.', 'info');
    } catch (err) {
      console.error('Error al eliminar pedido:', err);
      mostrarMensaje(`Error al eliminar pedido: ${err.message}`, 'error');
      throw err;
    } finally {
      setCargando(false);
    }
  };

  const globalState = {
    pedidos,
    cargando,
    error,
    crearPedido,
    eliminarPedido,
    recargarPedidos: cargarPedidos,
    feedback,
    cerrarMensaje,
    mostrarMensaje,
  };

  return (
    <PedidosContext.Provider value={globalState}>
      {children}
    </PedidosContext.Provider>
  );
}

export default PedidosProvider;

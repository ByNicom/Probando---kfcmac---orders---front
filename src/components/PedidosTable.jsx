import React, { useContext } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
  IconButton,
  Tooltip,
  CircularProgress,
  Box,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import LunchDiningIcon from '@mui/icons-material/LunchDining';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import ListAltIcon from '@mui/icons-material/ListAlt';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PedidosContext from '../providers/context';

export function PedidosTable() {
  const { pedidos, cargando, recargarPedidos, eliminarPedido } = useContext(PedidosContext);

  const renderIconoTipo = (tipo) => {
    const esCombo = String(tipo || '').toLowerCase().includes('combo');
    if (esCombo) {
      return (
        <Tooltip title="Combo" arrow>
          <Chip
            icon={<FastfoodIcon />}
            label="Combo"
            color="warning"
            variant="outlined"
            size="small"
          />
        </Tooltip>
      );
    }
    return (
      <Tooltip title="Solo Hamburguesa" arrow>
        <Chip
          icon={<LunchDiningIcon />}
          label="Solo Hamburguesa"
          color="info"
          variant="outlined"
          size="small"
        />
      </Tooltip>
    );
  };

  const handleEliminar = (id, nombreCliente) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar el pedido de "${nombreCliente}"?`)) {
      eliminarPedido(id);
    }
  };

  return (
    <Card elevation={3} sx={{ borderRadius: 2 }}>
      <CardHeader
        avatar={<ListAltIcon color="secondary" />}
        title={<Typography variant="h6" fontWeight="bold">Órdenes de Cocina</Typography>}
        subheader="Listado en tiempo real desde el BFF"
        action={
          <Tooltip title="Recargar pedidos desde el BFF">
            <span>
              <IconButton onClick={recargarPedidos} disabled={cargando} color="primary">
                {cargando ? <CircularProgress size={22} /> : <RefreshIcon />}
              </IconButton>
            </span>
          </Tooltip>
        }
        sx={{ borderBottom: '1px solid #eee' }}
      />
      <CardContent sx={{ p: 0 }}>
        <TableContainer component={Paper} elevation={0}>
          <Table aria-label="tabla de pedidos">
            <TableHead sx={{ backgroundColor: '#f9fafb' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Nombre del Cliente</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="right">Total de Compra</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="center">Tipo</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="center">Medio de Pago</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="center">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pedidos.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">
                      {cargando ? 'Cargando pedidos...' : 'No hay pedidos registrados aún.'}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                pedidos.map((pedido, index) => (
                  <TableRow
                    key={pedido.id || index}
                    hover
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      <Typography fontWeight="500">
                        {pedido.nombreCliente || pedido.cliente || 'Anónimo'}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography fontWeight="bold" color="success.main">
                        ${Number(pedido.total || 0).toLocaleString('es-CL')}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      {renderIconoTipo(pedido.tipoPedido || pedido.combo)}
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={pedido.medioPago || 'Efectivo'}
                        size="small"
                        color={String(pedido.medioPago).toLowerCase() === 'tarjeta' ? 'primary' : 'default'}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Eliminar pedido">
                        <span>
                          <IconButton
                            color="error"
                            size="small"
                            disabled={cargando}
                            onClick={() => handleEliminar(pedido.id, pedido.nombreCliente || 'Anónimo')}
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}

export default PedidosTable;

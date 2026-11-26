import React, { useState, useContext } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
  Typography,
  InputAdornment,
} from '@mui/material';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import PedidosContext from '../providers/context';

export function PedidosForm() {
  const { crearPedido, cargando } = useContext(PedidosContext);

  const [nombreCliente, setNombreCliente] = useState('');
  const [tipoPedido, setTipoPedido] = useState('Combo');
  const [total, setTotal] = useState('');
  const [medioPago, setMedioPago] = useState('Efectivo');
  const [errores, setErrores] = useState({});

  const validar = () => {
    const err = {};
    if (!nombreCliente.trim()) {
      err.nombreCliente = 'El nombre del cliente es obligatorio';
    }
    const totalNum = Number(total);
    if (!total || isNaN(totalNum) || totalNum <= 0) {
      err.total = 'El total debe ser mayor a 0';
    }
    setErrores(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validar()) return;

    try {
      await crearPedido({
        nombreCliente: nombreCliente.trim(),
        tipoPedido,
        total: Number(total),
        medioPago,
      });

      // Limpieza de formulario
      setNombreCliente('');
      setTipoPedido('Combo');
      setTotal('');
      setMedioPago('Efectivo');
      setErrores({});
    } catch {
      // Manejado en el Provider
    }
  };

  return (
    <Card elevation={3} sx={{ borderRadius: 2 }}>
      <CardHeader
        avatar={<FastfoodIcon color="primary" />}
        title={<Typography variant="h6" fontWeight="bold">Ingresar Pedido</Typography>}
        subheader="Registro de órdenes de cocina KFCMac"
        sx={{ borderBottom: '1px solid #eee' }}
      />
      <CardContent>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mt: 1 }}>
          <TextField
            label="Nombre del Cliente"
            fullWidth
            required
            value={nombreCliente}
            onChange={(e) => setNombreCliente(e.target.value)}
            error={Boolean(errores.nombreCliente)}
            helperText={errores.nombreCliente}
            placeholder="Ej: Nicolás Pérez"
            size="small"
          />

          <FormControl fullWidth size="small">
            <InputLabel id="tipo-pedido-label">Tipo de Pedido</InputLabel>
            <Select
              labelId="tipo-pedido-label"
              id="tipo-pedido-select"
              value={tipoPedido}
              label="Tipo de Pedido"
              onChange={(e) => setTipoPedido(e.target.value)}
            >
              <MenuItem value="Combo">Combo</MenuItem>
              <MenuItem value="Solo Hamburguesa">Solo Hamburguesa</MenuItem>
            </Select>
          </FormControl>

          <TextField
            label="Total de Compra"
            type="number"
            fullWidth
            required
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            error={Boolean(errores.total)}
            helperText={errores.total}
            placeholder="Ej: 8500"
            size="small"
            InputProps={{
              startAdornment: <InputAdornment position="start">$</InputAdornment>,
            }}
          />

          <FormControl fullWidth size="small">
            <InputLabel id="medio-pago-label">Medio de Pago</InputLabel>
            <Select
              labelId="medio-pago-label"
              id="medio-pago-select"
              value={medioPago}
              label="Medio de Pago"
              onChange={(e) => setMedioPago(e.target.value)}
            >
              <MenuItem value="Efectivo">Efectivo</MenuItem>
              <MenuItem value="Tarjeta">Tarjeta</MenuItem>
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            disabled={cargando}
            startIcon={<AddShoppingCartIcon />}
            sx={{ mt: 1, py: 1.2, fontWeight: 'bold' }}
          >
            {cargando ? 'Procesando...' : 'Agregar Pedido'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default PedidosForm;

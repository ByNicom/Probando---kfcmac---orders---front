/**
 * Cliente para consumir exclusivamente la capa BFF (NestJS en http://localhost:3000)
 */
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const bffService = {
  /**
   * Obtiene la lista de pedidos desde el BFF (el BFF se encarga de llamar a Mockoon y aplicar el mapper)
   */
  async getPedidos() {
    const response = await fetch(`${BASE_URL}/pedidos`);
    if (!response.ok) {
      throw new Error(`Error al obtener pedidos (${response.status}): ${response.statusText}`);
    }
    return await response.json();
  },

  /**
   * Crea un nuevo pedido a través del BFF
   */
  async createPedido(pedido) {
    const response = await fetch(`${BASE_URL}/pedidos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(pedido),
    });
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || `Error al crear pedido (${response.status})`);
    }
    return await response.json();
  },

  /**
   * Elimina un pedido a través del BFF
   */
  async deletePedido(id) {
    const response = await fetch(`${BASE_URL}/pedidos/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || `Error al eliminar pedido (${response.status})`);
    }
    return await response.json();
  },
};

export default bffService;

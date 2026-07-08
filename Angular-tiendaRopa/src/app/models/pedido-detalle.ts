// models/pedido-detalle.ts
export interface PedidoDetalle {
  id: number;
  idPedido: number;
  idProducto: number;
  cantidad: number;
  precioUnitario: number;
}
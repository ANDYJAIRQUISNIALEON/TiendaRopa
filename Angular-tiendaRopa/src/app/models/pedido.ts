// models/pedido.ts
export interface Pedido {
  id: number;
  idUsuario: number;
  estado: string;
  total: number;
}
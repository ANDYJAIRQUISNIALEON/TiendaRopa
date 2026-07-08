// pedidos-admin/pedidos-admin.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PedidoService } from '../services/pedido.service';
import { PedidoDetalleService } from '../services/pedido-detalle.service';
import { UsuarioService } from '../services/usuario.service';
import { ProductoService } from '../services/producto.service';
import { Pedido } from '../models/pedido';
import { PedidoDetalle } from '../models/pedido-detalle';
import { Usuario } from '../models/usuario';
import { Producto } from '../models/producto';

interface ItemCarrito {
  idProducto: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

@Component({
  selector: 'app-pedidos-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pedidos-admin.html',
  styleUrl: './pedidos-admin.css'
})
export class PedidosAdmin implements OnInit {
  private pedidoService = inject(PedidoService);
  private detalleService = inject(PedidoDetalleService);
  private usuarioService = inject(UsuarioService);
  private productoService = inject(ProductoService);

  pedidos: Pedido[] = [];
  usuarios: Usuario[] = [];
  productos: Producto[] = [];
  errorMensaje: string = '';

  // Búsqueda de cliente por cédula
  cedulaBuscada: string = '';
  usuarioEncontrado: Usuario | null = null;

  // Formulario nuevo pedido
  idProductoSeleccionado: number = 0;
  cantidadSeleccionada: number = 1;
  carrito: ItemCarrito[] = [];

  // Modal de detalle (pedidos ya existentes)
  detalleAbierto: boolean = false;
  detallesPedido: PedidoDetalle[] = [];
  pedidoSeleccionado: Pedido | null = null;

  ngOnInit(): void {
    this.cargarPedidos();
    this.cargarUsuarios();
    this.cargarProductos();
  }

  cargarPedidos(): void {
    this.pedidoService.obtenerPedidos().subscribe({
      next: (data) => { this.pedidos = data; },
      error: () => { this.errorMensaje = 'No se pudieron cargar los pedidos.'; }
    });
  }

  cargarUsuarios(): void {
    this.usuarioService.obtenerUsuarios().subscribe({
      next: (data) => { this.usuarios = data; }
    });
  }

  cargarProductos(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (data) => {
        this.productos = data;
        if (data.length > 0) this.idProductoSeleccionado = data[0].id;
      }
    });
  }

  nombreUsuario(idUsuario: number): string {
    const usuario = this.usuarios.find(u => u.id === idUsuario);
    return usuario ? usuario.nombre : 'Desconocido';
  }

  nombreProducto(idProducto: number): string {
    const producto = this.productos.find(p => p.id === idProducto);
    return producto ? producto.nombre : 'Desconocido';
  }

  // --- Búsqueda de cliente ---

  buscarUsuarioPorCedula(): void {
    if (!this.cedulaBuscada) return;

    this.usuarioService.buscarPorCedula(this.cedulaBuscada).subscribe({
      next: (usuario) => {
        this.usuarioEncontrado = usuario;
        this.errorMensaje = '';
      },
      error: () => {
        this.usuarioEncontrado = null;
        this.errorMensaje = 'No se encontró un usuario con esa cédula.';
      }
    });
  }

  // --- Carrito para armar el nuevo pedido ---

  agregarAlCarrito(): void {
    const producto = this.productos.find(p => p.id === +this.idProductoSeleccionado);
    if (!producto || this.cantidadSeleccionada <= 0) return;

    const existente = this.carrito.find(i => i.idProducto === producto.id);
    if (existente) {
      existente.cantidad += this.cantidadSeleccionada;
    } else {
      this.carrito.push({
        idProducto: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: this.cantidadSeleccionada
      });
    }
    this.cantidadSeleccionada = 1;
  }

  quitarDelCarrito(idProducto: number): void {
    this.carrito = this.carrito.filter(i => i.idProducto !== idProducto);
  }

  totalCarrito(): number {
    return this.carrito.reduce((sum, i) => sum + (i.precio * i.cantidad), 0);
  }

  crearPedido(): void {
    if (!this.usuarioEncontrado || this.carrito.length === 0) {
      this.errorMensaje = 'Busca un usuario válido y agrega al menos un producto.';
      return;
    }

    const nuevoPedido = {
      idUsuario: this.usuarioEncontrado.id,
      estado: 'pendiente',
      total: this.totalCarrito()
    };

    this.pedidoService.crearPedido(nuevoPedido).subscribe({
      next: (respuesta) => {
        const idPedido = respuesta.id;
        const solicitudes = this.carrito.map(item =>
          this.detalleService.agregarDetalle({
            idPedido: idPedido,
            idProducto: item.idProducto,
            cantidad: item.cantidad,
            precioUnitario: item.precio
          })
        );

        solicitudes.forEach(obs => obs.subscribe());

        this.carrito = [];
        this.cedulaBuscada = '';
        this.usuarioEncontrado = null;
        this.errorMensaje = '';
        this.cargarPedidos();
      },
      error: () => {
        this.errorMensaje = 'No se pudo crear el pedido.';
      }
    });
  }

  // --- Pedidos existentes ---

  cambiarEstado(pedido: Pedido, nuevoEstado: string): void {
    const actualizado = { ...pedido, estado: nuevoEstado };
    this.pedidoService.actualizarPedido(pedido.id, actualizado).subscribe({
      next: () => { pedido.estado = nuevoEstado; },
      error: () => { this.errorMensaje = 'No se pudo actualizar el estado.'; }
    });
  }

  verDetalle(pedido: Pedido): void {
    this.pedidoSeleccionado = pedido;
    this.detalleService.obtenerDetallesPorPedido(pedido.id).subscribe({
      next: (data) => {
        this.detallesPedido = data;
        this.detalleAbierto = true;
      },
      error: () => { this.errorMensaje = 'No se pudo cargar el detalle del pedido.'; }
    });
  }

  cerrarDetalle(): void {
    this.detalleAbierto = false;
    this.detallesPedido = [];
    this.pedidoSeleccionado = null;
  }

  eliminarPedido(id: number): void {
    this.pedidoService.eliminarPedido(id).subscribe({
      next: () => { this.cargarPedidos(); },
      error: () => { this.errorMensaje = 'No se pudo eliminar el pedido.'; }
    });
  }
}
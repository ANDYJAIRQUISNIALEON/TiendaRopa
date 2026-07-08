// dashboard/dashboard.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../services/usuario.service';
import { PedidoService } from '../services/pedido.service';
import { ProductoService } from '../services/producto.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private usuarioService = inject(UsuarioService);
  private pedidoService = inject(PedidoService);
  private productoService = inject(ProductoService);

  totalUsuarios: number = 0;
  totalPedidos: number = 0;
  totalProductos: number = 0;

  ngOnInit(): void {
    this.usuarioService.obtenerUsuarios().subscribe({
      next: (data) => { this.totalUsuarios = data.length; }
    });

    this.pedidoService.obtenerPedidos().subscribe({
      next: (data) => { this.totalPedidos = data.length; }
    });

    this.productoService.obtenerProductos().subscribe({
      next: (data) => { this.totalProductos = data.length; }
    });
  }
}
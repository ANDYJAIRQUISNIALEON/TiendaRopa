// home/home.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';
import { ProductoService } from '../services/producto.service';
import { Producto } from '../models/producto';
import { CarruselPrincipal } from '../carrusel-principal/carrusel-principal';
import { BeneficiosCompra } from "../beneficios-compra/beneficios-compra";
import { CategoriasComponent } from "../categorias-component/categorias-component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Header, CarruselPrincipal, BeneficiosCompra, CategoriasComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  private productoService = inject(ProductoService);

  productos: Producto[] = [];
  errorMensaje: string = '';

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: () => {
        this.errorMensaje = 'No se pudieron cargar los productos.';
      }
    });
  }

  obtenerUrlImagen(imagenUrl: string | null): string {
    if (!imagenUrl) return '';
    return `http://localhost:5123/imagenes/${imagenUrl}`;
  }
}
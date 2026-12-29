import { Component, inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../services/producto.service';
import { Producto } from '../models/producto';

@Component({
  selector: 'app-ofertas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ofertas.html',
  styleUrl: './ofertas.css'
})
export class Ofertas implements OnInit {
  private productoService = inject(ProductoService);

  @ViewChild('carrusel') carrusel!: ElementRef<HTMLDivElement>;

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

  moverCarrusel(direccion: number): void {
    const contenedor = this.carrusel.nativeElement;
    const distancia = 240; // ancho de tarjeta + gap, ajusta si cambias el tamaño
    contenedor.scrollBy({ left: distancia * direccion, behavior: 'smooth' });
  }
}
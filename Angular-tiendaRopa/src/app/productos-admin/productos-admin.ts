// productos-admin/productos-admin.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../services/producto.service';
import { Producto } from '../models/producto';

@Component({
  selector: 'app-productos-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos-admin.html',
  styleUrl: './productos-admin.css'
})
export class ProductosAdmin implements OnInit {
  private productoService = inject(ProductoService);

  productos: Producto[] = [];
  errorMensaje: string = '';

  nuevoNombre: string = '';
  nuevaDescripcion: string = '';
  nuevoPrecio: number = 0;
  nuevoStock: number = 0;
  archivoSeleccionado: File | null = null;

  productoEditadoId: number | null = null;
  imagenModalUrl: string | null = null;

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

  onArchivoSeleccionado(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.archivoSeleccionado = input.files[0];
    }
  }

  guardarProducto(): void {
    if (!this.nuevoNombre || this.nuevoPrecio <= 0) {
      this.errorMensaje = 'Nombre y precio son obligatorios.';
      return;
    }

    const producto = {
      nombre: this.nuevoNombre,
      descripcion: this.nuevaDescripcion,
      precio: this.nuevoPrecio,
      stock: this.nuevoStock
    };

    if (this.productoEditadoId === null) {
      // Crear producto nuevo
      this.productoService.agregarProducto(producto).subscribe({
        next: (respuesta) => {
          if (this.archivoSeleccionado) {
            this.subirImagenProducto(respuesta.id);
          } else {
            this.limpiarFormulario();
            this.cargarProductos();
          }
        },
        error: () => {
          this.errorMensaje = 'No se pudo agregar el producto.';
        }
      });
    } else {
      // Actualizar producto existente
      this.productoService.actualizarProducto(this.productoEditadoId, producto).subscribe({
        next: () => {
          if (this.archivoSeleccionado) {
            this.subirImagenProducto(this.productoEditadoId!);
          } else {
            this.limpiarFormulario();
            this.cargarProductos();
          }
        },
        error: () => {
          this.errorMensaje = 'No se pudo actualizar el producto.';
        }
      });
    }
  }

  subirImagenProducto(id: number): void {
    if (!this.archivoSeleccionado) return;

    this.productoService.subirImagen(id, this.archivoSeleccionado).subscribe({
      next: () => {
        this.limpiarFormulario();
        this.cargarProductos();
      },
      error: () => {
        this.errorMensaje = 'Producto guardado, pero no se pudo subir la imagen.';
        this.limpiarFormulario();
        this.cargarProductos();
      }
    });
  }

  editarProducto(producto: Producto): void {
    this.productoEditadoId = producto.id;
    this.nuevoNombre = producto.nombre;
    this.nuevaDescripcion = producto.descripcion;
    this.nuevoPrecio = producto.precio;
    this.nuevoStock = producto.stock;
    this.archivoSeleccionado = null;
  }

  eliminarProducto(id: number): void {
    this.productoService.eliminarProducto(id).subscribe({
      next: () => {
        this.cargarProductos();
      },
      error: () => {
        this.errorMensaje = 'No se pudo eliminar el producto.';
      }
    });
  }

  limpiarFormulario(): void {
    this.nuevoNombre = '';
    this.nuevaDescripcion = '';
    this.nuevoPrecio = 0;
    this.nuevoStock = 0;
    this.archivoSeleccionado = null;
    this.productoEditadoId = null;
    this.errorMensaje = '';
  }

  obtenerUrlImagen(imagenUrl: string | null): string {
    if (!imagenUrl) return '';
    return `http://localhost:5123/imagenes/${imagenUrl}`;
  }

  abrirModalImagen(imagenUrl: string): void {
    this.imagenModalUrl = this.obtenerUrlImagen(imagenUrl);
  }

  cerrarModalImagen(): void {
    this.imagenModalUrl = null;
  }
}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-beneficios-compra',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './beneficios-compra.html',
  styleUrl: './beneficios-compra.css'
})
export class BeneficiosCompra {
  beneficios = [
  { titulo: 'ENVÍO GRATIS', descripcion: 'Envío gratis desde $50 en tu compra.', imagen: 'entrega-gratis.png' },
  { titulo: 'CAMBIOS SIN COSTO', descripcion: 'Realiza tus cambios sin costos adicionales.', imagen: 'caja-de-devolucion.png' },
  { titulo: 'ENVOLVEMOS TUS REGALOS', descripcion: 'Envolvemos tus regalos sin costo extra.', imagen: 'icono_regalo.png' },
  { titulo: 'COMPRA POR WHATSAPP', descripcion: 'Tu compra siempre será 100% segura.', imagen: 'seguro.png' }
];
}
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carrusel-principal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrusel-principal.html',
  styleUrl: './carrusel-principal.css',
})
export class CarruselPrincipal implements OnInit, OnDestroy {

  textoBoton = 'Compra Ahora';

  imagenes: string[] = [
    '/img_/Gemini_1.png',
    '/img_/Gemini_2.jpg',
  ];

  indexActual = 0;
  private intervalId: any;

  ngOnInit(): void {
    this.intervalId = setInterval(() => this.siguiente(), 6000);
  }

  siguiente(): void {
    this.indexActual = (this.indexActual + 1) % this.imagenes.length;
  }

  anterior(): void {
    this.indexActual =
      (this.indexActual - 1 + this.imagenes.length) % this.imagenes.length;
  }

  irA(i: number): void {
    this.indexActual = i;
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
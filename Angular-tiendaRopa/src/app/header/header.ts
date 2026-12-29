import { RouterLink } from '@angular/router';
import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {

  textos: string[] = [
    'ENVÍOS A TODO EL <span>ECUADOR</span>',
    'DESCUENTO DEL <span>10%</span> EN TU PRIMERA COMPRA',
    'ENVÍO <span>GRATIS</span> EN COMPRAS MAYORES A $50'
  ];

  index = 0;
  textoActual = '';
  private intervalId: any;

    // ===== NUEVO: secciones del mega menú =====
  secciones = [
    { nombre: 'MUJER', ruta: 'mujer',
      imagenes: ['img1/mujer1.jpg', 'img1/mujer2.jpg'],
      categorias: ['Blusas', 'Jeans', 'Vestidos'] },
    { nombre: 'HOMBRE', ruta: 'hombre',
      imagenes: ['img1/hombre1.jpg', 'img1/hombre2.jpg'],
      categorias: ['Boxers', 'Medias', 'Camisetas', 'Camisas', 'Jeans', 'Pantalones', 'Shorts', 'Chompas', 'Zapatos'] },
    { nombre: 'JÓVENES', ruta: 'jovenes',
      imagenes: ['img1/joven1.jpg', 'img1/joven2.jpg'],
      categorias: ['Hoodies', 'Jeans'] },
    { nombre: 'NIÑOS', ruta: 'ninos',
      imagenes: ['img1/nino1.jpg', 'img1/nino2.jpg'],
      categorias: ['Camisetas', 'Shorts'] }
  ];
  buscadorAbierto = false;
frecuentes = ['Camisetas', 'Jeans', 'Boxers', 'Zapatos', 'Vestidos'];

abrirBuscador(campo: HTMLInputElement): void {
  this.buscadorAbierto = true;
  setTimeout(() => campo.focus(), 300);  // pone el cursor listo para escribir
}

  ngOnInit(): void {
    this.textoActual = this.textos[0];

    this.intervalId = setInterval(() => {
      this.animarCambio();
    }, 5000);
  }

  private animarCambio(): void {
    const p = document.querySelector('.barra-texto p') as HTMLElement;
    if (!p) return;

    p.style.opacity = '0';
    p.style.transform = 'translateX(20px)';

    setTimeout(() => {
      this.index = (this.index + 1) % this.textos.length;
      this.textoActual = this.textos[this.index];

      p.style.transform = 'translateX(-20px)';
      setTimeout(() => {
        p.style.opacity = '1';
        p.style.transform = 'translateX(0)';
      }, 50);
    }, 300);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  irArriba(): void {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
}
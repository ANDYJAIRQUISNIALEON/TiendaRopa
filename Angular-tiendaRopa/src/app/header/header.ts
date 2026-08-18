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

  ngOnInit(): void {
    this.textoActual = this.textos[0];

    this.intervalId = setInterval(() => {
      this.animarCambio();
    }, 2000);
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
}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';
import { CarruselPrincipal } from '../carrusel-principal/carrusel-principal';
import { BeneficiosCompra } from "../beneficios-compra/beneficios-compra";
import { CategoriasComponent } from "../categorias-component/categorias-component";
import { Ofertas } from "../ofertas/ofertas";
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Header, CarruselPrincipal, BeneficiosCompra, CategoriasComponent, Ofertas, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}
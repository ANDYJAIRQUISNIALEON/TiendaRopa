import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
 
interface Categoria {
  nombre: string;
  imagen: string;
}
 
@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categorias-component.html',
  styleUrl: 'categorias-component.css'
})
export class CategoriasComponent {
  categorias: Categoria[] = [
    { nombre: 'MUJER', imagen: 'img_/Gemini_Mujer.jpg' },
    { nombre: 'HOMBRE', imagen: 'img_/Gemini_Hombre.jpg' },
    { nombre: 'JÓVENES', imagen: 'img_/Gemini_Jovenes.jpg' },
    { nombre: 'NIÑOS', imagen: 'img_/Gemini_ninos.jpg' }
  ];
 
  verColeccion(categoria: Categoria) {
    // TODO navegar a la ruta de la colección correspondiente
    console.log('Ver colección:', categoria.nombre);
  }
}
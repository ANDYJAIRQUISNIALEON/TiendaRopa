// registro/registro.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);

  nombre: string = '';
  correo: string = '';
  contrasena: string = '';
  cedula: string = '';
  errorMensaje: string = '';

  registrar(): void {
    if (!this.nombre || !this.correo || !this.contrasena || !this.cedula) {
      this.errorMensaje = 'Todos los campos son obligatorios.';
      return;
    }

    const nuevoUsuario = {
      nombre: this.nombre,
      correo: this.correo,
      contrasena: this.contrasena,
      cedula: this.cedula,
      idRol: 2 // 2 = cliente
    };

    this.usuarioService.registrarUsuario(nuevoUsuario).subscribe({
      next: () => {
        this.errorMensaje = '';
        this.router.navigate(['/login']);
      },
      error: () => {
        this.errorMensaje = 'No se pudo registrar el usuario. Verifica los datos.';
      }
    });
  }
}
// login/login.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);

  correo: string = '';
  contrasena: string = '';
  errorMensaje: string = '';
  mostrarContrasena: boolean = false;

  iniciarSesion(): void {
    if (!this.correo || !this.contrasena) {
      this.errorMensaje = 'Correo y contraseña son obligatorios.';
      return;
    }

    this.usuarioService.loginUsuario(this.correo, this.contrasena).subscribe({
      next: (usuario) => {
        this.errorMensaje = '';

        if (usuario.idRol === 1) {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: () => {
        this.errorMensaje = 'Correo o contraseña incorrectos.';
      }
    });
  }
}
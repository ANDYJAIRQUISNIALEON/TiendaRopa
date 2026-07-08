// usuarios-admin/usuarios-admin.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../services/usuario.service';
import { RolService } from '../services/rol.service';
import { Usuario } from '../models/usuario';
import { Rol } from '../models/rol';

@Component({
  selector: 'app-usuarios-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios-admin.html',
  styleUrl: './usuarios-admin.css'
})
export class UsuariosAdmin implements OnInit {
  private usuarioService = inject(UsuarioService);
  private rolService = inject(RolService);

  usuarios: Usuario[] = [];
  roles: Rol[] = [];
  errorMensaje: string = '';

  nuevoNombre: string = '';
  nuevoCorreo: string = '';
  nuevaContrasena: string = '';
  nuevaCedula: string = '';
  nuevoIdRol: number = 0;

  usuarioEditadoId: number | null = null;

  ngOnInit(): void {
    this.cargarUsuarios();
    this.cargarRoles();
  }

  cargarUsuarios(): void {
    this.usuarioService.obtenerUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
      },
      error: () => {
        this.errorMensaje = 'No se pudieron cargar los usuarios.';
      }
    });
  }

  cargarRoles(): void {
    this.rolService.obtenerRoles().subscribe({
      next: (data) => {
        this.roles = data;
        if (this.roles.length > 0 && this.nuevoIdRol === 0) {
          this.nuevoIdRol = this.roles[0].id;
        }
      },
      error: () => {
        this.errorMensaje = 'No se pudieron cargar los roles.';
      }
    });
  }

  nombreRol(idRol: number): string {
    const rol = this.roles.find(r => r.id === idRol);
    return rol ? rol.nombre : 'Sin rol';
  }

  guardarUsuario(): void {
    if (!this.nuevoNombre || !this.nuevoCorreo || !this.nuevaContrasena || !this.nuevoIdRol) {
      this.errorMensaje = 'Todos los campos son obligatorios.';
      return;
    }

    const usuario = {
      nombre: this.nuevoNombre,
      correo: this.nuevoCorreo,
      contrasena: this.nuevaContrasena,
      cedula: this.nuevaCedula,
      idRol: this.nuevoIdRol
    };

    if (this.usuarioEditadoId === null) {
      this.usuarioService.registrarUsuario(usuario).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarUsuarios();
        },
        error: () => {
          this.errorMensaje = 'No se pudo agregar el usuario.';
        }
      });
    } else {
      this.usuarioService.actualizarUsuario(this.usuarioEditadoId, usuario).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarUsuarios();
        },
        error: () => {
          this.errorMensaje = 'No se pudo actualizar el usuario.';
        }
      });
    }
  }

  editarUsuario(usuario: Usuario): void {
    this.usuarioEditadoId = usuario.id;
    this.nuevoNombre = usuario.nombre;
    this.nuevoCorreo = usuario.correo;
    this.nuevaContrasena = usuario.contrasena;
    this.nuevaCedula = usuario.cedula;
    this.nuevoIdRol = usuario.idRol;
  }

  eliminarUsuario(id: number): void {
    this.usuarioService.eliminarUsuario(id).subscribe({
      next: () => {
        this.cargarUsuarios();
      },
      error: () => {
        this.errorMensaje = 'No se pudo eliminar el usuario.';
      }
    });
  }

  limpiarFormulario(): void {
    this.nuevoNombre = '';
    this.nuevoCorreo = '';
    this.nuevaContrasena = '';
    this.nuevaCedula = '';
    this.nuevoIdRol = this.roles.length > 0 ? this.roles[0].id : 0;
    this.usuarioEditadoId = null;
    this.errorMensaje = '';
  }
}
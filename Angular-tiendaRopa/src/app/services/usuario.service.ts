// services/usuario.service.ts
import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Usuario } from "../models/usuario";

@Injectable({
    providedIn: 'root'
})
export class UsuarioService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:5123/api/usuario';

    obtenerUsuarios(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(this.apiUrl);
    }//

    obtenerUsuarioPorId(id: number): Observable<Usuario> {
        return this.http.get<Usuario>(`${this.apiUrl}/${id}`);
    }//

    buscarPorCedula(cedula: string): Observable<Usuario> {
        return this.http.get<Usuario>(`${this.apiUrl}/buscar-cedula/${cedula}`);
    }//

    registrarUsuario(usuario: Omit<Usuario, 'id'>): Observable<Usuario> {
        return this.http.post<Usuario>(this.apiUrl, usuario);
    }//

    loginUsuario(correo: string, contrasena: string): Observable<Usuario> {
        return this.http.post<Usuario>(`${this.apiUrl}/login`, { correo, contrasena });
    }//

    actualizarUsuario(id: number, usuario: Omit<Usuario, 'id'>) {
        return this.http.put(`${this.apiUrl}/${id}`, usuario);
    }//

    eliminarUsuario(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }//
}
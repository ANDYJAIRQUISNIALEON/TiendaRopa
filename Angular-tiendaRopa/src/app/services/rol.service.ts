// services/rol.service.ts
import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Rol } from "../models/rol";

@Injectable({
    providedIn: 'root'
})
export class RolService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:5123/api/rol';

    obtenerRoles(): Observable<Rol[]> {
        return this.http.get<Rol[]>(this.apiUrl);
    }

    obtenerRolPorId(id: number): Observable<Rol> {
        return this.http.get<Rol>(`${this.apiUrl}/${id}`);
    }

    crearRol(rol: Omit<Rol, 'id'>): Observable<Rol> {
        return this.http.post<Rol>(this.apiUrl, rol);
    }
}
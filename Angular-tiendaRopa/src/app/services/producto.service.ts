// services/producto.service.ts
import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Producto } from "../models/producto";

@Injectable({
    providedIn: 'root'
})
export class ProductoService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:5123/api/producto';

    obtenerProductos(): Observable<Producto[]> {
        return this.http.get<Producto[]>(this.apiUrl);
    }

    obtenerProductoPorId(id: number): Observable<Producto> {
        return this.http.get<Producto>(`${this.apiUrl}/${id}`);
    }

    agregarProducto(producto: Omit<Producto, 'id' | 'imagenUrl'>): Observable<{ mensaje: string, id: number }> {
        return this.http.post<{ mensaje: string, id: number }>(this.apiUrl, producto);
    }

    actualizarProducto(id: number, producto: Omit<Producto, 'id' | 'imagenUrl'>) {
        return this.http.put(`${this.apiUrl}/${id}`, producto);
    }

    subirImagen(id: number, archivo: File): Observable<{ mensaje: string, imagenUrl: string }> {
        const formData = new FormData();
        formData.append('archivo', archivo);
        return this.http.post<{ mensaje: string, imagenUrl: string }>(`${this.apiUrl}/subir-imagen/${id}`, formData);
    }

    eliminarProducto(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
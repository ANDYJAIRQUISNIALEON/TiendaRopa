// services/pedido.service.ts
import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Pedido } from "../models/pedido";

@Injectable({
    providedIn: 'root'
})
export class PedidoService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:5123/api/pedido';

    obtenerPedidos(): Observable<Pedido[]> {
        return this.http.get<Pedido[]>(this.apiUrl);
    }

    obtenerPedidoPorId(id: number): Observable<Pedido> {
        return this.http.get<Pedido>(`${this.apiUrl}/${id}`);
    }

    obtenerPedidosPorUsuario(idUsuario: number): Observable<Pedido[]> {
        return this.http.get<Pedido[]>(`${this.apiUrl}/usuario/${idUsuario}`);
    }

    crearPedido(pedido: Omit<Pedido, 'id'>): Observable<{ mensaje: string, id: number }> {
        return this.http.post<{ mensaje: string, id: number }>(this.apiUrl, pedido);
    }

    actualizarPedido(id: number, pedido: Omit<Pedido, 'id'>) {
        return this.http.put(`${this.apiUrl}/${id}`, pedido);
    }

    eliminarPedido(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
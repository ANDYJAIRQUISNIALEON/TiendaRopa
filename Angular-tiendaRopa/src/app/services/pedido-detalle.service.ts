// services/pedido-detalle.service.ts
import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { PedidoDetalle } from "../models/pedido-detalle";

@Injectable({
    providedIn: 'root'
})
export class PedidoDetalleService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:5123/api/pedidodetalle';

    obtenerDetallesPorPedido(idPedido: number): Observable<PedidoDetalle[]> {
        return this.http.get<PedidoDetalle[]>(`${this.apiUrl}/pedido/${idPedido}`);
    }

    agregarDetalle(detalle: Omit<PedidoDetalle, 'id'>): Observable<PedidoDetalle> {
        return this.http.post<PedidoDetalle>(this.apiUrl, detalle);
    }

    eliminarDetalle(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
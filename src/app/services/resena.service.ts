import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Resena } from '../models/resena.model';

@Injectable({
    providedIn: 'root',
})
export class ResenaService {
    private API_URL = 'http://localhost:4000/api/resenas';
    private http = inject(HttpClient);

    createResena(resena: Resena): Observable<Resena> {
        return this.http.post<Resena>(this.API_URL, resena);
    }

    deleteResena(resenaId: string): Observable<Resena> {
        return this.http.delete<Resena>(this.API_URL + `/${resenaId}`);
    }

    getResenas(): Observable<Resena[]> {
        return this.http.get<Resena[]>(this.API_URL);
    }

    getResenasByOferta(ofertaId: string): Observable<Resena[]> {
        return this.http.get<Resena[]>(this.API_URL + `/oferta/${ofertaId}`);
    }




}
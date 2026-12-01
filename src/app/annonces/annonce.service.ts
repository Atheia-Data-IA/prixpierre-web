import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Annonce } from './annonce';

@Injectable({ providedIn: 'root' })
export class AnnonceService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/annonces';

  lister(ville?: string): Observable<Annonce[]> {
    const params = ville ? new HttpParams().set('ville', ville) : undefined;
    return this.http.get<Annonce[]>(this.baseUrl, { params });
  }

  detail(id: string): Observable<Annonce> {
    return this.http.get<Annonce>(`${this.baseUrl}/${encodeURIComponent(id)}`);
  }
}

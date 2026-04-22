import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Auth } from './auth';
import { Evenement } from '../model/evenement.model';
import { Genre } from '../model/genre.model';
import { GenreWrapper } from '../model/genreWrapped.model';

@Injectable({ providedIn: 'root' })
export class EvenementService {

  apiURL = 'http://localhost:8083/evenements/api';
  apiURLGenre = 'http://localhost:8083/evenements/genres';

  constructor(private http: HttpClient, private authService: Auth) {}

  getAuthHeaders(): HttpHeaders {
    let jwt = this.authService.getToken();
    return new HttpHeaders({ 'Authorization': 'Bearer ' + jwt });
  }

  listeEvenements(): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(this.apiURL + "/all");
  }

  ajouterEvenement(evt: Evenement): Observable<Evenement> {
    return this.http.post<Evenement>(`${this.apiURL}/addeve`, evt,
      { headers: this.getAuthHeaders() });
  }

  consulterEvenement(id: number): Observable<Evenement> {
    return this.http.get<Evenement>(`${this.apiURL}/getbyid/${id}`,
      { headers: this.getAuthHeaders() });
  }

  updateEvenement(evt: Evenement): Observable<Evenement> {
    return this.http.put<Evenement>(`${this.apiURL}/updateeve`, evt,
      { headers: this.getAuthHeaders() });
  }

  supprimerEvenement(id: number) {
    return this.http.delete(`${this.apiURL}/deleve/${id}`,
      { headers: this.getAuthHeaders() });
  }

  listeGenres(): Observable<Genre[]> {
  return this.http.get<Genre[]>(this.apiURLGenre,
    { headers: this.getAuthHeaders() });
}

  ajouterGenre(gen: Partial<Genre>): Observable<Genre> {
    return this.http.post<Genre>(this.apiURLGenre, gen,
      { headers: this.getAuthHeaders() });
  }

  updateGenre(gen: Genre): Observable<Genre> {
    return this.http.put<Genre>(`${this.apiURLGenre}/${gen.idGenre}`, gen,
      { headers: this.getAuthHeaders() });
  }

  rechercherParNom(nom: string): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(`${this.apiURL}/eveByName/${nom}`,
      { headers: this.getAuthHeaders() });
  }

  rechercherParGenre(idGenre: number): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(`${this.apiURL}/evegen/${idGenre}`,
      { headers: this.getAuthHeaders() });
  }
}
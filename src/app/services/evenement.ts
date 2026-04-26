import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Auth } from './auth';
import { Evenement } from '../model/evenement.model';
import { Genre } from '../model/genre.model';
import { Image } from '../model/image.model';

@Injectable({ providedIn: 'root' })
export class EvenementService {

  // context path = /evenements → URL finale : http://localhost:8083/evenements/api/...
  apiURL = 'http://localhost:8083/evenements/api';
  apiURLGenre = 'http://localhost:8083/evenements/genres';

  constructor(private http: HttpClient, private authService: Auth) { }

  // Plus besoin de getAuthHeaders() manuel → le token-interceptor l'ajoute automatiquement

  listeEvenements(): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(this.apiURL + '/all');
  }

  ajouterEvenement(evt: Evenement): Observable<Evenement> {
    return this.http.post<Evenement>(`${this.apiURL}/addeve`, evt);
  }

  consulterEvenement(id: number): Observable<Evenement> {
    return this.http.get<Evenement>(`${this.apiURL}/getbyid/${id}`);
  }

  updateEvenement(evt: Evenement): Observable<Evenement> {
    return this.http.put<Evenement>(`${this.apiURL}/updateeve`, evt);
  }

  supprimerEvenement(id: number) {
    return this.http.delete(`${this.apiURL}/deleve/${id}`);
  }

  listeGenres(): Observable<Genre[]> {
    return this.http.get<Genre[]>(this.apiURLGenre);
  }

  ajouterGenre(gen: Partial<Genre>): Observable<Genre> {
    return this.http.post<Genre>(this.apiURLGenre, gen);
  }

  updateGenre(genre: Genre): Observable<Genre> {
    return this.http.put<Genre>(`${this.apiURLGenre}/${genre.idGenre}`, genre);
  }

  rechercherParNom(nom: string): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(`${this.apiURL}/eveByName/${nom}`);
  }

  rechercherParGenre(idGenre: number): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(`${this.apiURL}/evegen/${idGenre}`);
  }

  private get imageURL(): string {
    return this.apiURL.replace('/api', '');
  }

  uploadImage(file: File, filename: string): Observable<Image> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    return this.http.post<Image>(this.imageURL + '/image/upload', imageFormData);
  }

  loadImage(id: number): Observable<Image> {
    return this.http.get<Image>(this.imageURL + '/image/get/info/' + id);
  }



  uploadImageEve(file: File, filename: string, idEve: number): Observable<any> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    return this.http.post(this.imageURL + '/image/uploadImageEve/' + idEve, imageFormData);
  }

  supprimerImage(id: number): Observable<any> {
    return this.http.delete(this.imageURL + '/image/delete/' + id);
  }
}
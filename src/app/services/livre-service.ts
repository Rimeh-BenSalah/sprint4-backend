import { Injectable } from '@angular/core';
import { Livre } from '../model/livre.model';
import { Theme } from '../model/theme.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs/operators';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class LivreService {
  apiURL: string = 'http://localhost:8081/livres/api';
  apiURLThe: string = 'http://localhost:8081/livres/api/the';
  apiURLTh: string = 'http://localhost:8081/livres/the';
  livres!: Livre[];
  themes!: Theme[];
  livre!: Livre;

  constructor(private http: HttpClient) { }

  listeLivre(): Observable<Livre[]> {
    return this.http.get<Livre[]>(this.apiURL + '/all');
  }

  ajouterLivre(liv: Livre): Observable<Livre> {
    return this.http.post<Livre>(this.apiURL + '/addlivre', liv, httpOptions);
  }

  supprimerLivre(id: number): Observable<any> {
    const url = `${this.apiURL}/dellivre/${id}`;
    return this.http.delete(url);
  }

  consulterLivre(id: number): Observable<Livre> {
    const url = `${this.apiURL}/getbyid/${id}`;
    return this.http.get<Livre>(url);
  }

  updateLivre(liv: Livre): Observable<Livre> {
    return this.http.put<Livre>(this.apiURL + '/updatelivre', liv, httpOptions);
  }

  listeThemes(): Observable<Theme[]> {
    return this.http.get<Theme[]>(this.apiURLTh);
  }

  consulterTheme(id: number): Theme {
    return this.themes.find((the) => the.idThe == id)!;
  }

  rechercherParTheme(idThe: number): Observable<Livre[]> {
    return this.http.get<Livre[]>(`${this.apiURL}/all`).pipe(
      map(livres =>
        livres.filter(l =>
          l.theme &&
          Number(l.theme.idThe) === Number(idThe)
        )
      )
    );
  }

  rechercherParNom(nom: string): Observable<Livre[]> {
    const url = `${this.apiURL}/livsByName/${nom}`;
    return this.http.get<Livre[]>(url);
  }

  ajouterTheme(the: Theme): Observable<Theme> {
    return this.http.post<Theme>(this.apiURLThe, the, httpOptions);
  }
}
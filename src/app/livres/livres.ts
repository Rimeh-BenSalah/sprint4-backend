import { Component, OnInit } from '@angular/core';
import { Livre } from '../model/livre.model';
import { LivreService } from '../services/livre-service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-livres',
  imports: [CommonModule],
  templateUrl: './livres.html',
  styleUrl: './livres.css'
})
export class Livres implements OnInit {

  livres!: Livre[];

  constructor(private livreService: LivreService) { }

  ngOnInit(): void {
    this.chargerLivres();
  }

  chargerLivres() {
    this.livreService.listeLivre().subscribe(livs => {
      console.log(livs);
      this.livres = livs;
    });
  }

  supprimerLivre(l: Livre) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.livreService.supprimerLivre(l.idLivre!).subscribe(() => {
        console.log("livre supprimé");
        this.chargerLivres();
      });
  }
}
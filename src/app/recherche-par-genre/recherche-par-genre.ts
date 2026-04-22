import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth } from '../services/auth';
import { EvenementService } from '../services/evenement';
import { Evenement } from '../model/evenement.model';
import { Genre } from '../model/genre.model';

@Component({
  selector: 'app-recherche-par-genre',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-genre.html'
})
export class RechercheParGenre implements OnInit {

  evenements!: Evenement[];
  genres!: Genre[];
  idGenre!: string;

  constructor(
    private evenementService: EvenementService,
    private router: Router,
    public authService: Auth
  ) {}

  ngOnInit(): void {
    this.evenements = [];
    this.evenementService.listeGenres().subscribe(gen => {
      this.genres = gen;
    });
  }

  onChange() {
    if (this.idGenre) {
      this.evenementService.rechercherParGenre(+this.idGenre).subscribe(evt => {
        this.evenements = evt;
      });
    } else {
      this.evenements = [];
    }
  }

  supprimerEvenement(evt: Evenement) {
    if (confirm("Voulez-vous vraiment supprimer cet événement ?")) {
      this.evenementService.supprimerEvenement(evt.idEvenement).subscribe(() => {
        this.evenements = this.evenements.filter(e => e.idEvenement !== evt.idEvenement);
      });
    }
  }

  modifierEvenement(evt: Evenement) {
    this.router.navigate(['updateEvenement', evt.idEvenement]);
  }
}
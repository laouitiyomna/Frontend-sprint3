import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth } from '../services/auth';
import { Evenement } from '../model/evenement.model';
import { EvenementService } from '../services/evenement';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-nom.html'
})
export class RechercheParNom implements OnInit {

  searchTerm: string = '';
  nomEvenement: string = '';
  evenements: Evenement[] = [];
  allEvenements: Evenement[] = [];

  constructor(
    private evenementService: EvenementService,
    private router: Router,
    public authService: Auth
  ) {}

  ngOnInit(): void {
    this.evenementService.listeEvenements().subscribe(evt => {
      this.allEvenements = evt;
    });
    this.evenements = [];
  }

  onKeyUp(filterText: string) {
    if (!filterText.trim()) {
      this.evenements = [];
      return;
    }
    this.evenementService.listeEvenements().subscribe(evt => {
      this.allEvenements = evt;
      this.evenements = this.allEvenements.filter(e =>
        e.nomEvenement.toLowerCase().includes(filterText.toLowerCase())
      );
    });
  }

  rechercherEvenements() {
    if (!this.nomEvenement.trim()) {
      this.evenements = [];
      return;
    }
    this.evenementService.rechercherParNom(this.nomEvenement).subscribe(evt => {
      this.evenements = evt;
    });
  }

  modifierEvenement(evt: Evenement) {
    this.router.navigate(['updateEvenement', evt.idEvenement]);
  }

  supprimerEvenement(evt: Evenement) {
    if (confirm("Voulez-vous vraiment supprimer cet événement ?")) {
      this.evenementService.supprimerEvenement(evt.idEvenement).subscribe(() => {
        this.evenements = this.evenements.filter(e => e.idEvenement !== evt.idEvenement);
      });
    }
  }
}
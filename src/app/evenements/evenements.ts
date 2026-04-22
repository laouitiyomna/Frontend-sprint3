import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';
import { EvenementService } from '../services/evenement';
import { Evenement } from '../model/evenement.model';

@Component({
  selector: 'app-evenements',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './evenements.html',
  styleUrls: ['./evenement.css']
})
export class Evenements implements OnInit {
  evenements!: Evenement[];

  constructor(private evenementService: EvenementService, public authService: Auth) {}

  ngOnInit() {
    this.chargerEvenements();
  }

  chargerEvenements() {
    this.evenementService.listeEvenements().subscribe((evts: Evenement[]) => {
      this.evenements = evts;
    });
  }

  supprimerEvenement(evt: Evenement) {
    if (confirm("Etes-vous sûr ?")) {
      this.evenementService.supprimerEvenement(evt.idEvenement).subscribe(() => {
        this.chargerEvenements();
      });
    }
  }
}
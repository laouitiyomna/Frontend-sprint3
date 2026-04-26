import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';
import { EvenementService } from '../services/evenement';
import { Evenement } from '../model/evenement.model';
import { Image } from '../model/image.model';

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
    this.evenements.forEach(evt => {
      if (evt.images && evt.images.length > 0) {
        evt.imageStr = 'data:' + evt.images[0].type + ';base64,' + evt.images[0].image;
      }
    });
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
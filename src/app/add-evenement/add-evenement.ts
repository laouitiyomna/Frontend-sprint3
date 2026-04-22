import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Evenement } from '../model/evenement.model';
import { Genre } from '../model/genre.model';
import { EvenementService } from '../services/evenement';

@Component({
  selector: 'app-add-evenement',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-evenement.html'
})
export class AddEvenement implements OnInit {

  newEvenement = new Evenement();
  message!: string;
  genres!: Genre[];
  newIdGenre!: number;

  constructor(private evenementService: EvenementService, private router: Router) {}

  ngOnInit() {
    this.evenementService.listeGenres().subscribe(gens => {
      this.genres = gens;
    });
  }

  addEvenement() {
    if (!this.newIdGenre) return;
    this.newEvenement.genre = this.genres.find(gen => gen.idGenre == this.newIdGenre)!;
    this.evenementService.ajouterEvenement(this.newEvenement).subscribe(evt => {
      this.router.navigate(['evenements']);
    });
  }
}
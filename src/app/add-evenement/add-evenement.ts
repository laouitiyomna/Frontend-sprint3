import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Evenement } from '../model/evenement.model';
import { Genre } from '../model/genre.model';
import { Image } from '../model/image.model';
import { EvenementService } from '../services/evenement';

@Component({
  selector: 'app-add-evenement',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-evenement.html',
})
export class AddEvenement implements OnInit {

  newEvenement = new Evenement();
  genres!: Genre[];
  newIdGenre!: number;
  uploadedImage!: File;
  imagePath: any;

  constructor(private evenementService: EvenementService, private router: Router) {}

  ngOnInit() {
    this.evenementService.listeGenres().subscribe(gens => {
      this.genres = gens;
    });
  }

  onImageUpload(event: any) {
    this.uploadedImage = event.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(this.uploadedImage);
    reader.onload = (_event) => { this.imagePath = reader.result; };
  }

 addEvenement() {
  if (!this.newIdGenre) return;
  this.newEvenement.genre = this.genres.find(gen => gen.idGenre == this.newIdGenre)!;

  this.evenementService.ajouterEvenement(this.newEvenement).subscribe((eve) => {
    if (this.uploadedImage) {
      this.evenementService.uploadImageEve(
        this.uploadedImage, this.uploadedImage.name, eve.idEvenement
      ).subscribe(() => {
        this.router.navigate(['evenements']);
      });
    } else {
      this.router.navigate(['evenements']);
    }
  });
}
}
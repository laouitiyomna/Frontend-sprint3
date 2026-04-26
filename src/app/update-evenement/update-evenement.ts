import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Evenement } from '../model/evenement.model';
import { Genre } from '../model/genre.model';
import { Image } from '../model/image.model';
import { EvenementService } from '../services/evenement';

@Component({
  selector: 'app-update-evenement',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-evenement.html',
})
export class UpdateEvenement implements OnInit {

  currentEvenement = new Evenement();
  genres!: Genre[];
  updatedGenreId!: number;
  uploadedImage!: File;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private evenementService: EvenementService
  ) { }

  ngOnInit(): void {
    this.evenementService.listeGenres().subscribe(gens => {
      this.genres = gens;
    });

    this.evenementService.consulterEvenement(
      this.activatedRoute.snapshot.params['id']
    ).subscribe(evt => {
      this.currentEvenement = evt;
      this.updatedGenreId = this.currentEvenement.genre?.idGenre!;
    });
  }

  onImageUpload(event: any) {
    if (event.target.files && event.target.files.length) {
      this.uploadedImage = event.target.files[0];
    }
  }

  onAddImageEvenement() {
    this.evenementService.uploadImageEve(
      this.uploadedImage, this.uploadedImage.name, this.currentEvenement.idEvenement
    ).subscribe((img: Image) => {
      this.currentEvenement.images.push(img);
    });
  }

  supprimerImage(img: Image) {
    if (confirm("Etes-vous sûr ?")) {
      this.evenementService.supprimerImage(img.idImage).subscribe(() => {
        const index = this.currentEvenement.images.indexOf(img, 0);
        if (index > -1) {
          this.currentEvenement.images.splice(index, 1);
        }
      });
    }
  }

  updateEvenement() {
    this.currentEvenement.genre = this.genres.find(
      gen => gen.idGenre == this.updatedGenreId
    )!;
    this.evenementService.updateEvenement(this.currentEvenement).subscribe(() => {
      this.router.navigate(['evenements']);
    });
  }
}
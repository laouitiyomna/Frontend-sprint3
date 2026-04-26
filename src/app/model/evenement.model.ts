import { Image } from './image.model';
import { Genre } from "./genre.model";

export class Evenement {
  idEvenement!: number;
  nomEvenement!: string;
  lieu!: string;
  dateEvenement!: Date;
  organisateur!: string;
  genre?: Genre;
  email!: string;
  images!: Image[];
  imageStr!: string;
}
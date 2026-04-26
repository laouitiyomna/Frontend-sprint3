import { Routes } from '@angular/router';
import { Evenements } from './evenements/evenements';
import { AddEvenement } from './add-evenement/add-evenement';
import { UpdateEvenement } from './update-evenement/update-evenement';
import { RechercheParGenre } from './recherche-par-genre/recherche-par-genre';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { Login } from './login/login';
import { Forbidden } from './forbidden/forbidden';
import { evenementGuard } from './services/evenement-guard';
import { ListeGenres } from './liste-genres/liste-genres';
import { Register } from './register/register';
import { VerifEmail } from './verif-email/verif-email';

export const routes: Routes = [
  { path: 'evenements', component: Evenements },
  { path: 'add-evenement', component: AddEvenement, canActivate: [evenementGuard] },
  { path: 'updateEvenement/:id', component: UpdateEvenement, canActivate: [evenementGuard] },
  { path: 'RechercheParGenre', component: RechercheParGenre },
  { path: 'rechercheParNom', component: RechercheParNom },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'verifEmail', component: VerifEmail },
  { path: 'app-forbidden', component: Forbidden },
  { path: 'ListeGenres', component: ListeGenres, canActivate: [evenementGuard] },
  { path: '', redirectTo: 'evenements', pathMatch: 'full' },
];
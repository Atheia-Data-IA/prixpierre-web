import { Routes } from '@angular/router';
import { AnnonceDetail } from './annonces/annonce-detail';
import { AnnonceListe } from './annonces/annonce-liste';

export const routes: Routes = [
  { path: '', component: AnnonceListe, title: 'PrixPierre - Annonces' },
  { path: 'annonces/:id', component: AnnonceDetail, title: 'PrixPierre - Annonce' },
  { path: '**', redirectTo: '' },
];

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./liga-clubs/liga-clubs.routes').then((m) => m.LIGA_CLUBS_ROUTES)
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'teams',
  }
];

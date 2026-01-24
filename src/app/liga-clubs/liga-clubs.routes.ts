import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import * as fromLigaClubs from './store/liga-clubs.reducer';
import { LigaClubsEffects } from './store/liga-clubs.effects';
import { LigaClubsFacade } from './store/liga-clubs.facade';
import { TeamsService } from './services/teams.service';

export const LIGA_CLUBS_ROUTES: Routes = [
  {
    path: 'teams',
    loadComponent: () => import('./teams/teams.component').then(m => m.TeamsComponent),
    providers: [
      provideState(fromLigaClubs.featureName, fromLigaClubs.ligaClubsReducer),
      provideEffects([LigaClubsEffects]),
      LigaClubsFacade,
      TeamsService
    ]
  }
];

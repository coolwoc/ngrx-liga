import { Injectable, inject } from "@angular/core";
import { Actions, createEffect, ofType, OnInitEffects } from "@ngrx/effects";
import { Action} from "@ngrx/store";
import { Observable, of} from "rxjs";
import {
  catchError,
  map,
  mergeMap,
  switchMap
} from "rxjs/operators";
import { Player } from '../interfaces/Player';
import { Team } from "../interfaces/Team";
import { TeamsService } from "../services/teams.service";
import { clubActions } from "./liga-clubs.action-types";

@Injectable()
export class LigaClubsEffects implements OnInitEffects {
  private readonly action$ = inject(Actions);
  private readonly teamsService = inject(TeamsService);

  getAllTeamsRequested$ = createEffect((): Observable<any> => {
    return this.action$.pipe(
      ofType(clubActions.getTeams),
      switchMap(() =>
        this.teamsService.getAllTeams().pipe(
          map((resp: Team[]) => clubActions.getTeamsSuccess({ teams: resp })),
          catchError((error: any) =>
            of(clubActions.getTeamsFailure({ messageError: error }))
          )
        )
      )
    );
  });

  getAllPlayersByTeam$ = createEffect(
    (): Observable<any> =>
      this.action$.pipe(
        ofType(clubActions.setTeamSuccess),
        mergeMap((action) =>
          this.teamsService.getPlayersByTeamId(action.selectedTeam).pipe(
            map((resp: Player[]) =>
              clubActions.getPlayersByTeamSuccess({ selectedTeamPlayers: resp })
            ),
            catchError((error: any) =>
              of(clubActions.getTeamsFailure({ messageError: error }))
            )
          )
        )
      )
  );

  ngrxOnInitEffects(): Action {
    return clubActions.getTeams();
  }
}

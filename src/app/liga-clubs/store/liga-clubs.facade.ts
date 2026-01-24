import { Injectable, inject } from "@angular/core";
import { Store } from "@ngrx/store";
import { Observable } from "rxjs";
import { LigaClubs } from "./liga-clubs.reducer";
import * as LigaSelectors from "../store/liga-clubs.selectors";
import * as LigaActions from "../store/liga-clubs.actions";
import { Team } from "../interfaces/Team";
import { Player } from "../interfaces/Player";

@Injectable()
export class LigaClubsFacade {
  private readonly store = inject<Store<LigaClubs>>(Store);

  teams$: Observable<Team[]> = this.store.select(LigaSelectors.getAllLigaTeams);

  isLoading$: Observable<boolean> = this.store.select(LigaSelectors.isLoading);
  messageError$: Observable<string> = this.store.select(
    LigaSelectors.getTeamsFailure
  );
  selectedTeam$: Observable<Team | null> = this.store.select(
    LigaSelectors.getSelectedTeam
  );

  selectedTeamPlayers: Observable<any> = this.store.select(
    LigaSelectors.selectedPlayerByTeam
  );
  messageErrorPlayers$: Observable<string> = this.store.select(
    LigaSelectors.selectedPlayerByTeamFailure
  );

  selectedPlayer: Observable<Player> = this.store.select(
    LigaSelectors.setPlayer
  );

  loadLigaClubsData(): void {
    this.store.dispatch(LigaActions.getTeams());
  }
}

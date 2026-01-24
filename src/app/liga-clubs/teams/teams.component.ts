import { Component, ChangeDetectionStrategy, inject } from "@angular/core";
import { AsyncPipe } from "@angular/common";
import { Store } from "@ngrx/store";
import { Observable } from "rxjs";
import { clubActions } from "../store/liga-clubs.action-types";
import { LigaClubsFacade } from "../store/liga-clubs.facade";
import { Team } from "../interfaces/Team";
import { ItemsListComponent } from "../../shared/items-list/items-list.component";

@Component({
  selector: "app-teams",
  templateUrl: "./teams.component.html",
  styleUrls: ["./teams.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [AsyncPipe, ItemsListComponent]
})
export class TeamsComponent {
  readonly store = inject(Store);
  private readonly ligaClubsFacade = inject(LigaClubsFacade);

  readonly teamHeader = 'Liga Teams';
  readonly playersHeader = 'Players by Team';
  readonly teams$: Observable<Team[]> = this.ligaClubsFacade.teams$;
  readonly isLoading$: Observable<boolean> = this.ligaClubsFacade.isLoading$;
  readonly messageError$: Observable<string> = this.ligaClubsFacade.messageError$;
  readonly selectedTeamPlayers$: Observable<any[]> = this.ligaClubsFacade.selectedTeamPlayers;
  readonly messageErrorPlayers$: Observable<string> = this.ligaClubsFacade.messageErrorPlayers$;

  constructor() {
    this.ligaClubsFacade.loadLigaClubsData();
  }

  handlerSelectedItem(itemTeam: any) {
    itemTeam.id
      ? this.store.dispatch(
          clubActions.setTeamSuccess({ selectedTeam: itemTeam })
        )
      : this.store.dispatch(
          clubActions.setPlayerSuccess({ selectedPlayer: itemTeam })
        );
  }
}

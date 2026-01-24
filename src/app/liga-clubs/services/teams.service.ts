import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { throwError } from "rxjs";
import { Observable } from "rxjs/internal/Observable";
import { catchError, map } from "rxjs/operators";
import { environment } from "../../../environments/environment";
import { Team } from "../interfaces/Team";
import { Player } from "../interfaces/Player";
import { PlayerApiResponse } from "../interfaces/PlayerApi";
import { transformPlayersFromApi } from "../utils/api-transformers";

const API_TEAMS: string = environment.apiURL + `${"/api/teams"}`;
const API_PLAYERS: string = environment.apiURL + `${"/api/players"}`;

@Injectable()
export class TeamsService {
  private readonly http = inject(HttpClient);

  httpOptions = {
    headers: new HttpHeaders({
      "Content-Type": "application/json;charset=UTF-8;",
    }),
  };

  getAllTeams(): Observable<any> | any {
    return this.http.get<Team[]>(API_TEAMS, this.httpOptions).pipe(
      map((res: Team[]) => res),
      catchError(this.errorHandler(Error))
    );
  }

  getPlayersByTeamId(team: Team): Observable<Player[]> {
    return this.http.get<PlayerApiResponse[]>(API_PLAYERS, this.httpOptions).pipe(
      map((apiPlayers: PlayerApiResponse[]) => {
        // Filter players by team ID (using snake_case from API)
        const filteredApiPlayers = apiPlayers.filter((player) => player.id_team === team.id);
        // Transform to camelCase format
        return transformPlayersFromApi(filteredApiPlayers);
      }),
      catchError(this.errorHandler(Error))
    );
  }

  errorHandler(error: any): any {
    return throwError(() => new Error(error));
  }
}

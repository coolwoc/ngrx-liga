import { Player } from '../interfaces/Player';
import { PlayerApiResponse } from '../interfaces/PlayerApi';

/**
 * Transforms API response (snake_case) to internal Player format (camelCase)
 */
export function transformPlayerFromApi(apiPlayer: PlayerApiResponse): Player {
  return {
    avg: apiPlayer.avg,
    clause: apiPlayer.clause,
    fav: apiPlayer.fav,
    idCompetition: apiPlayer.id_competition,
    idComunio: apiPlayer.id_comunio,
    idTeam: apiPlayer.id_team,
    idUc: apiPlayer.id_uc,
    lastModified: apiPlayer.last_modified,
    matchInfo: apiPlayer.match_info,
    name: apiPlayer.name,
    picture: apiPlayer.picture,
    points: apiPlayer.points,
    position: apiPlayer.position,
    prevValue: apiPlayer.prev_value,
    shield: apiPlayer.shield,
    status: apiPlayer.status,
    streak: apiPlayer.streak,
    tsPic: apiPlayer.ts_pic,
    value: apiPlayer.value,
  };
}

/**
 * Transforms array of API players to internal format
 */
export function transformPlayersFromApi(apiPlayers: PlayerApiResponse[]): Player[] {
  return apiPlayers.map(transformPlayerFromApi);
}

import { Player } from '../interfaces/Player';

/**
 * Creates a mock Player object with camelCase properties for testing
 */
export function createMockPlayer(overrides?: Partial<Player>): Player {
  return {
    avg: 8.2,
    clause: 69825000,
    fav: 1,
    idCompetition: 1,
    idComunio: 1927,
    idTeam: 20,
    idUc: 1191943,
    lastModified: "2020-10-07 05:07:06",
    matchInfo: { isHome: true, rivalTeamId: 19 },
    name: "Gerard Moreno",
    picture: "https://d1.gomister.com/img/players/476.png",
    points: 41,
    position: 4,
    prevValue: 16713000,
    shield: 0,
    status: null,
    streak: {
      3: {
        color: 0,
        gameweek: 3,
        idPlayer: 476,
        idTeam: 20,
        points: 0,
      },
      4: {
        color: 3,
        gameweek: 4,
        idPlayer: 476,
        idTeam: 20,
        points: 9,
      },
      5: {
        color: 3,
        gameweek: 5,
        idPlayer: 476,
        idTeam: 20,
        points: 8,
      },
    },
    tsPic: 1571127522,
    value: 16768000,
    ...overrides,
  };
}

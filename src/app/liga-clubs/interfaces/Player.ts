/**
 * Internal Player interface - uses camelCase conventions
 * This is the interface used throughout the application
 */
export interface Player {
  avg: number;
  clause: number;
  fav: number;
  idCompetition: number;
  idComunio: number;
  idTeam: number;
  idUc: number;
  lastModified: string;
  matchInfo: any;
  name: string;
  picture: string;
  points: number;
  position: number;
  prevValue: number;
  shield: number;
  status: string | null;
  streak: any;
  tsPic: number;
  value: number;
}

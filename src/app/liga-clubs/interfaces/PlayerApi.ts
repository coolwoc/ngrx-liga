/* eslint-disable @typescript-eslint/naming-convention */
/**
 * API Response interface - matches backend snake_case format
 * This interface should only be used for API responses
 */
export interface PlayerApiResponse {
  avg: number;
  clause: number;
  fav: number;
  id_competition: number;
  id_comunio: number;
  id_team: number;
  id_uc: number;
  last_modified: string;
  match_info: any;
  name: string;
  picture: string;
  points: number;
  position: number;
  prev_value: number;
  shield: number;
  status: string | null;
  streak: any;
  ts_pic: number;
  value: number;
}

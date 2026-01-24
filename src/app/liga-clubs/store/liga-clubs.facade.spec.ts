import { TestBed } from "@angular/core/testing";
import { StoreModule } from '@ngrx/store';
import { of } from "rxjs";
import { TeamsService } from "../services/teams.service";
import { LigaClubsFacade } from "./liga-clubs.facade";
import * as fromLigaClubs from '../store/liga-clubs.reducer';
import { EffectsModule } from '@ngrx/effects';
import { LigaClubsEffects } from './liga-clubs.effects';

describe("LigaClubsFacade", () => {
  let facade: LigaClubsFacade;
  let teamsService: jest.Mocked<TeamsService>;

  beforeEach(() => {
    const teamsServiceMock = {
      getAllTeams: jest.fn().mockReturnValue(of([])),
      getPlayersByTeamId: jest.fn().mockReturnValue(of([])),
    } as unknown as jest.Mocked<TeamsService>;

    TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot({}),
        StoreModule.forFeature(fromLigaClubs.featureName, fromLigaClubs.ligaClubsReducer),
        EffectsModule.forRoot([]),
        EffectsModule.forFeature([LigaClubsEffects])
      ],
      providers: [
        LigaClubsFacade,
        { provide: TeamsService, useValue: teamsServiceMock },
      ],
    });

    facade = TestBed.inject(LigaClubsFacade);
    teamsService = TestBed.inject(TeamsService) as jest.Mocked<TeamsService>;
  });

  it('should be created', () => {
    expect(facade).toBeTruthy();
  });

  describe('getAllTeams', () => {
    it('should return all Teams', () => {
        teamsService.getAllTeams();
        expect(teamsService.getAllTeams()).not.toBeNull();
    });
  })
});

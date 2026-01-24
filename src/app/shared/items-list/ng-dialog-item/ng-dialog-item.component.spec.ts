import { waitForAsync, ComponentFixture, TestBed } from "@angular/core/testing";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";
import { NgDialogItemComponent } from "./ng-dialog-item.component";

describe("NgDialogItemComponent", () => {
  let component: NgDialogItemComponent;
  let fixture: ComponentFixture<NgDialogItemComponent>;

  const PlayersDataStub = {
    avg: 1,
    clause: 1,
    fav: 1,
    idCompetition: 1,
    idComunio: 1,
    idTeam: 1,
    idUc: 1,
    lastModified: "lastModified",
    matchInfo: {},
    name: "name",
    picture: "picture",
    points: 1,
    position: 1,
    prevValue: 1,
    shield: 1,
    status: "status",
    streak: {},
    tsPic: 1,
    value: 1,
  };

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [NgDialogItemComponent],
      providers: [{ provide: MAT_DIALOG_DATA, useValue: PlayersDataStub }],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NgDialogItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});

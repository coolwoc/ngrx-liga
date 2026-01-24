import { waitForAsync, ComponentFixture, TestBed } from "@angular/core/testing";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ItemsListComponent } from "./items-list.component";

describe("ItemsListComponent", () => {
  let component: ItemsListComponent;
  let fixture: ComponentFixture<ItemsListComponent>;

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
      imports: [ItemsListComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { myData: PlayersDataStub } },
      ],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemsListComponent);
    component = fixture.componentInstance;
    // Initialize required inputs
    component.data = [];
    component.isLoading = false;
    component.messageError = '';
    component.title = 'Test Title';
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  // it("onclick, should emit value", () => {
  //   spyOn(component.selectedItem, "emit");
  //   const item = {};
  //   component.itemSelected({ stopPropagation: () => {} } as MouseEvent);
  //   expect(component.itemSelected).toHaveBeenCalledWith({});
  // });
});

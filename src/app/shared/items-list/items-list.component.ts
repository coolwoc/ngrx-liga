import {
  Component,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  inject,
} from "@angular/core";
import { NgClass } from "@angular/common";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { MatListModule } from "@angular/material/list";
import { Team } from "../../liga-clubs/interfaces/Team";
import { NgDialogItemComponent } from "./ng-dialog-item/ng-dialog-item.component";

@Component({
  selector: "app-items-list",
  templateUrl: "./items-list.component.html",
  styleUrls: ["./items-list.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [NgClass, MatDialogModule, MatListModule]
})
export class ItemsListComponent {
  private readonly matDialog = inject(MatDialog);

  @Input() data!: any[];
  @Input() messageError!: string;
  @Input() isLoading!: boolean;
  @Input() title!: string;
  @Output() selectedItem: EventEmitter<Team> = new EventEmitter<Team>();

  itemSelected(item: any) {
    this.selectedItem.emit(item);
  }

  openDialog(item: any) {
    this.matDialog.open(NgDialogItemComponent, {
      width      : '100%',
      maxWidth   : '250px',
      height     : 'auto',
      panelClass : 'ng-dialog-theme-item-list',
      data: item,
    });
  }
}

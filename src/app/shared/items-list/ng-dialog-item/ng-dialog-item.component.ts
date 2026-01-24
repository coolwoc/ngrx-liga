import {
  Component,
  ChangeDetectionStrategy,
  inject,
} from "@angular/core";
import { CurrencyPipe as NgCurrencyPipe } from "@angular/common";
import { MAT_DIALOG_DATA, MatDialogModule } from "@angular/material/dialog";
import { Player } from "../../../liga-clubs/interfaces/Player";
import { CurrencyPipe as ThousandPipe } from "../../../pipes/currency.pipe";

@Component({
  selector: "app-ng-dialog-item",
  templateUrl: "./ng-dialog-item.component.html",
  styleUrls: ["./ng-dialog-item.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [MatDialogModule, NgCurrencyPipe, ThousandPipe]
})
export class NgDialogItemComponent {
  readonly data = inject<Player>(MAT_DIALOG_DATA);
}

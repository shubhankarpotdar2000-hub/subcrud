import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Icard } from 'src/app/consts/card';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';
import { CardService } from 'src/app/services/card.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-card-list',
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss']
})
export class CardListComponent implements OnInit {
@Input() cardInfo !: Icard
  constructor(
    private _madDialog : MatDialog,
    private _cardservice : CardService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onRemove(id : string){
    let matconfig = new MatDialogConfig()
    matconfig.data = `Are you sure you want to remove this card with id <strong>${id}</strong>?`
    matconfig.width = '400px'
    let matref = this._madDialog.open(GetconfirmComponent,matconfig)
    matref.afterClosed()
    .subscribe((res:boolean) =>{
      if(res){
        this._cardservice.removecard(id)
        this._snackbar.snackbar(`the card with id ${id} is removed successfully`)
      }
    })
  }

  onEditcard(ob: Icard){
    this._cardservice.editcard(ob)
  }

}

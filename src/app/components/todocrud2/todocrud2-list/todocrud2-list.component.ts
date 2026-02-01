import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Icrud } from 'src/app/consts/todocrud2';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { Todocrud2Service } from 'src/app/services/todocrud2.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';
import { Itodo2 } from 'src/app/consts/todo2';

@Component({
  selector: 'app-todocrud2-list',
  templateUrl: './todocrud2-list.component.html',
  styleUrls: ['./todocrud2-list.component.scss']
})
export class Todocrud2ListComponent implements OnInit {
@Input() todoInfo !: Array<Icrud>
  constructor(
    private todocrudservice2 : Todocrud2Service,
    private _snackbar : SnackbarService,
    private _matDialog : MatDialog

  ) { }

  ngOnInit(): void {
  }

//   onRemovetodo(id : string){

// let matConfig = new MatDialogConfig();
// matConfig.width = '400px';
// matConfig.data = `Are you sure you want to remove this data with id ${id} ??`

// this._matDialog.open(GetconfirmComponent, matConfig)
// .afterClosed()
//     .subscribe((res:boolean) =>{
//       if(res){
//         this.todocrudservice2.onRemove(id)
//     .subscribe({
//       next : data =>{
//         console.log(data)
//         this._snackbar.snackbar(`the todoItem with id ${id} is removed successfully`)
//       },
//       error: err =>{
//         console.log(err)
//       }
//     })
//   }
// }

  onEdit(edit :Icrud){
    console.log(edit)
    this.todocrudservice2.onEdittodo(edit)
  }

// }


onRemovetodo(id: string) {

  let matConfig = new MatDialogConfig();
  matConfig.width = '400px';
  matConfig.data = `Are you sure you want to remove this data with id ${id} ??`;

  this._matDialog.open(GetconfirmComponent, matConfig)
    .afterClosed()
    .subscribe((res: boolean) => {
      if (res) {
        this.todocrudservice2.onRemove(id)
          .subscribe({
            next: data => {
              console.log(data);
              this._snackbar.snackbar(
                `The todo item with id ${id} is removed successfully`
              );
            },
            error: err => {
              console.log(err);
            }
          });
      }
    });
} 

trackById(index:number, todo2:Itodo2){
  return todo2.todoId
}

}
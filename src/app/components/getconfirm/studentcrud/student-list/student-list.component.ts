import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Istudent } from 'src/app/consts/student';
import { GetconfirmComponent } from '../../getconfirm.component';
import { StudentService } from 'src/app/services/student.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
@Input()stdInfo !: Array<Istudent>
  constructor(
    private _matdialog : MatDialog,
    private _studentservice : StudentService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onRemovestd(id : string){
    let matconfig = new MatDialogConfig()
    matconfig.data = `are you sure you want to remove this student ?  `
    matconfig.width= '400px'
   let marref=  this._matdialog.open(GetconfirmComponent,matconfig)
  marref.afterClosed()
    .subscribe((res:boolean) =>{
      if(res){
        this._studentservice.removestd(id)
        this._snackbar.snackbar(`the student with id ${id} is removed successfully`)
      }
    })
  }
  
onEditstd(edit : Istudent){
  this._studentservice.getEditstd(edit)
}

trackById(index:number, student:Istudent){
  return student.stdId
}
  

}

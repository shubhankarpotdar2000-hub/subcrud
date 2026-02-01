import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from 'src/app/consts/student';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
 @ViewChild('stdForm')stdForm !: NgForm
 @Output()emitstdadd : EventEmitter<Istudent> = new EventEmitter<Istudent>()
 isInEditMode : boolean = false

studentId!: string
  constructor(
    private _studentservice : StudentService,
    private _snackbar : SnackbarService

  ) { }

  ngOnInit(): void {
    this._studentservice.editstudentObs$
    .subscribe({
      next : data =>{
        this.isInEditMode = true
        this.studentId = data.stdId
        this.stdForm.form.patchValue(data)
        
      }
    })
  }

  onstdsubmit(){
    if(this.stdForm.valid){
      let stdobj : Istudent ={
        ...this.stdForm.value,
        stdId : Date.now().toString()
        
      }
      this.stdForm.reset()
      this._studentservice.addstd(stdobj)
      .subscribe({
        next: data =>{
          this.emitstdadd.emit(data)
          
        }
      })
    }
  }

  onUPdate(){
    if(this.stdForm.valid){
      let stdObj : Istudent = {
        ...this.stdForm.value,
        stdId : this.studentId
      }
      this._studentservice.onUpdate(stdObj)
      this.stdForm.reset()
      this.isInEditMode = false
      this._snackbar.snackbar(`the student with id ${stdObj.stdId} is updated successfully`)
    }
  }

}

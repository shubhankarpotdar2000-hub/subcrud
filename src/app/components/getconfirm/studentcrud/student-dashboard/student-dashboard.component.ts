import { Component, OnInit } from '@angular/core';
import { Istudent } from 'src/app/consts/student';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
stdArr : Istudent[] = []


  constructor(
    private _studentservice : StudentService,
    private _snackbarservece : SnackbarService
  ) { }

  ngOnInit(): void {
    this._studentservice.getstudents().subscribe(a =>{
      this.stdArr = a
    })
  }

  getstdadd(add : Istudent){
    this.stdArr.unshift(add)
    this._snackbarservece.snackbar(`the student with id ${add.stdId} is added successfully`)
   
  }

}

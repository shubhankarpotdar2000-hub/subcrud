import { Component, OnInit } from '@angular/core';
import { Icrud } from 'src/app/consts/todocrud2';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { Todocrud2Service } from 'src/app/services/todocrud2.service';

@Component({
  selector: 'app-todocrud2-dashboard',
  templateUrl: './todocrud2-dashboard.component.html',
  styleUrls: ['./todocrud2-dashboard.component.scss']
})
export class Todocrud2DashboardComponent implements OnInit {
  todoArr2 : Array<Icrud> = []
  constructor(
    private _todoservice2 : Todocrud2Service,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoservice2.fetchtodo().subscribe({
      next: data =>{
        this.todoArr2 = data
      },
      error : err =>{
        console.log(err)
      }
    })
  }


  getAddtodo(adtodo : Icrud){
    this.todoArr2.unshift(adtodo)
    this._snackbar.snackbar(`the todoItem with id ${adtodo} is added successfully`)
  }

}

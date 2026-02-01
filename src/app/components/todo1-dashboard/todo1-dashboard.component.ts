import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/consts/todo1';
import { TodoService } from 'src/app/services/todo.service';

@Component({
  selector: 'app-todo1-dashboard',
  templateUrl: './todo1-dashboard.component.html',
  styleUrls: ['./todo1-dashboard.component.scss']
})
export class Todo1DashboardComponent implements OnInit {
todoArr : Itodo[] = []
  constructor(
    private _todoservice : TodoService
  ) { }

  ngOnInit(): void {
  this._todoservice.fetchtodo()
  .subscribe({
    next: data => {
      this.todoArr = data
    },
    error: err =>{
      console.log(err)
    }

    
  })
  }

  getAddtodo(add: Itodo){
    this.todoArr.unshift(add)
    console.log(add);
  }

}

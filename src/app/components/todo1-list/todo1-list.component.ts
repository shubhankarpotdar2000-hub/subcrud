import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from 'src/app/consts/todo1';
import { TodoService } from 'src/app/services/todo.service';

@Component({
  selector: 'app-todo1-list',
  templateUrl: './todo1-list.component.html',
  styleUrls: ['./todo1-list.component.scss']
})
export class Todo1ListComponent implements OnInit {
@Input() todoInfo !: Array<Itodo>
  constructor(
    private _todoservice : TodoService
  ) { }

  ngOnInit(): void {

    
  }

  onRemove(id: string){
    this._todoservice.remove(id).subscribe({
      next : data=>{
        console.log(data)
      },
      error : err =>{
        console.log(err)
      }
    }
    )

  }

  onEdit(editid : Itodo){
    this._todoservice.Editedtodo(editid)
  }

  trackById(index:number, todo: Itodo){
    return todo.todoId
  }

}

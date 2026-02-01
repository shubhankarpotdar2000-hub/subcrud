import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/consts/todo1';
import { TodoService } from 'src/app/services/todo.service';

@Component({
  selector: 'app-todo1-form',
  templateUrl: './todo1-form.component.html',
  styleUrls: ['./todo1-form.component.scss']
})
export class Todo1FormComponent implements OnInit {
@ViewChild('todoForm1') todoForm1 !: NgForm
@Output() emitAddtodo: EventEmitter<Itodo> = new EventEmitter<Itodo>()
isInEditMode:boolean = false
  constructor(
    private _todoservice: TodoService
  ) { }

  TodoId !: string
  ngOnInit(): void {
    this._todoservice.editedobs$
    .subscribe({
      next : data =>{
        this.isInEditMode = true
        this.TodoId = data.todoId
        this.todoForm1.form.patchValue(data)
      },
      error : err =>{
      console.log(err)
      }
    })
  }

  ontodoAdd(){
    if(this.todoForm1.valid){
      let todoobj: Itodo = {
        ...this.todoForm1.value,
        todoId: Date.now().toString()
      }
      this._todoservice.addtodo(todoobj).subscribe(a =>{
        this.emitAddtodo.emit(a)
        this.todoForm1.reset()
        console.log(a)
      })

    }
  }

  onUpdate(){
    if(this.todoForm1.valid){
      let updateobj : Itodo ={
        ...this.todoForm1.value,
        todoId : this.TodoId
      }
      this._todoservice.onUpdate(updateobj)
      this.todoForm1.reset()
      this.isInEditMode = false

    }
  }

}

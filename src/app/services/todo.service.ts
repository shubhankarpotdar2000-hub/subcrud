import { Injectable } from '@angular/core';
import { Itodo } from '../consts/todo1';
import { todoData } from '../models/todo1';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
todoArr : Array<Itodo> = todoData
  constructor() { }

  private edittodo$ : Subject<Itodo> = new Subject<Itodo>()
  editedobs$ : Observable<Itodo> = this.edittodo$.asObservable()

  fetchtodo(): Observable<Itodo[]>{
    return of(this.todoArr)
  }

  addtodo(todo: Itodo){
    return of(todo)
  }

  remove(todoId: string){
    let getIndex = this.todoArr.findIndex(t =>t.todoId === todoId)
   let todoArr =  this.todoArr.splice(getIndex, 1)
    return of(todoArr[0])
  }

  Editedtodo(data : Itodo){
    this.edittodo$.next(data)
  }

  onUpdate(todo : Itodo){
    let getupIndex = this.todoArr.findIndex(a =>a.todoId === todo.todoId)
    this.todoArr[getupIndex] = todo
  }


}

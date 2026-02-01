import { Injectable } from '@angular/core';
import { Icrud } from '../consts/todocrud2';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Todocrud2Service {
todoArr2 : Array<Icrud> =[{
  todoItem : 'Angular',
  todoId : '9sdkfj'
}]

  constructor() { }

  private edittodo$ : Subject<Icrud> = new Subject<Icrud>()
  edittodoObs$ : Observable<Icrud> = this.edittodo$.asObservable()

  fetchtodo() : Observable<Icrud[]>{
    return of(this.todoArr2)
  }

  onAddtodo(todo:Icrud){
    return of(todo)
  }

  onRemove(id:string){
    let val = this.todoArr2.findIndex(t => t.todoId === id)
    let todoArr2 = this.todoArr2.splice(val, 1)
    return of(todoArr2[0])
  }

  onEdittodo(edit : Icrud){
    this.edittodo$.next(edit)
  }

  onUpdate(todo : Icrud){
    let getIndex = this.todoArr2.findIndex(t =>t.todoId === todo.todoId)
    this.todoArr2[getIndex] = todo
  }

}

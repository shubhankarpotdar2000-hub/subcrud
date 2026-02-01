import { Injectable } from '@angular/core';
import { Itodo2 } from '../consts/todo2';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class SecondService {
  // todoArr: Array<Itodo2> = [{
  //   todoItem: 'jhon',
  //   todoId: '87sdfh'
  // }]

  // edittodo$: Subject<Itodo2> = new Subject<Itodo2>



  // constructor() { }

  // getData(): Observable<Itodo2[]> {
  //   return of(this.todoArr)
  // }

  // addtodo(todo: Itodo2) {
  //   return of(todo)
  // }

  // onRemove(id: string) {
  //   let val = this.todoArr.findIndex(t => t.todoId === id)
  //   if (val > -1) {
  //     this.todoArr.splice(val, 1)
  //   }


  // }
}

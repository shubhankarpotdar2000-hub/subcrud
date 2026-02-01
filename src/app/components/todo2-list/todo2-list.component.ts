import { Component, Input, OnInit } from '@angular/core';
import { Itodo2 } from 'src/app/consts/todo2';
import { SecondService } from 'src/app/services/second.service';

@Component({
  selector: 'app-todo2-list',
  templateUrl: './todo2-list.component.html',
  styleUrls: ['./todo2-list.component.scss']
})
export class Todo2ListComponent {
// @Input()todoInfo !: Array<Itodo2>
//   constructor(
//     private secondservice : SecondService
//   ) { }

//   ngOnInit(): void {
//   }

// ontodoRemove(todoId : string){
// this.secondservice.onRemove(todoId)

// }

// ontodoedit(t: Itodo2){
//   this.secondservice.edittodo$.next(t)
// }

}

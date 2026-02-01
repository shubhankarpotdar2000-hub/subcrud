import { Component, OnInit } from '@angular/core';
import { Itodo2 } from 'src/app/consts/todo2';
import { SecondService } from 'src/app/services/second.service';

@Component({
  selector: 'app-todo2-dashboard',
  templateUrl: './todo2-dashboard.component.html',
  styleUrls: ['./todo2-dashboard.component.scss']
})
export class Todo2DashboardComponent  {
// todoArr : Array<Itodo2> = []
//   constructor(
//     private _secondservice : SecondService
//   ) { }

//   ngOnInit(): void {
//     this._secondservice.getData()
//     .subscribe({
//       next : data =>{
//         this.todoArr = data
//       },
//       error: err =>{
//         console.log(err)
//       }
//     })
//   }

//   getAddtodo(add : Itodo2){
//     this.todoArr.unshift(add)
//   }

}

import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo2 } from 'src/app/consts/todo2';
import { SecondService } from 'src/app/services/second.service';

@Component({
  selector: 'app-todo2-form',
  templateUrl: './todo2-form.component.html',
  styleUrls: ['./todo2-form.component.scss']
})
export class Todo2FormComponent {
// @ViewChild('todoForm2') todoForm2 !: NgForm
// @Output() emitAddtodo : EventEmitter<Itodo2> = new EventEmitter<Itodo2>()
//   isInEditMode : boolean = false
//   TodoId !: string
//   constructor(
//     private _secondservice: SecondService
//   ) { }

//   ngOnInit(): void {
   
//   }

//   ontodoAdd(){
//     if(this.todoForm2.valid){
//       let addtodoObj : Itodo2 = {
//         ...this.todoForm2.value,
//         todoId: Date.now().toString()
//       }
//       this.todoForm2.reset()
//       this._secondservice.addtodo(addtodoObj)
//       .subscribe({
//         next: data =>{
//           this.emitAddtodo.emit(data)
          
//         }
//       })
      
//     }
//   }

}

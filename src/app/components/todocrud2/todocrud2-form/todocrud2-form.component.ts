import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Icrud } from 'src/app/consts/todocrud2';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { Todocrud2Service } from 'src/app/services/todocrud2.service';

@Component({
  selector: 'app-todocrud2-form',
  templateUrl: './todocrud2-form.component.html',
  styleUrls: ['./todocrud2-form.component.scss']
})
export class Todocrud2FormComponent implements OnInit {
  @ViewChild('todocrudForm2')todocrudForm2 !: NgForm
  isInEditMode : boolean = false
  @Output() emitAddtodo: EventEmitter<Icrud> = new EventEmitter<Icrud>()
  constructor(
    private _todocrudservice2 : Todocrud2Service,
    private _snackbar : SnackbarService
  ) { }

  todoIdd !: string
  ngOnInit(): void {
    this._todocrudservice2.edittodoObs$
    .subscribe({
      next : data =>{
        this.isInEditMode = true
        this.todoIdd = data.todoId
        this.todocrudForm2.form.patchValue(data)
      },
      error: err =>{
        console.log(err)
      }
    })
  }

  ontodoAdd(){
    if(this.todocrudForm2.valid){
      let todoObject : Icrud = {
        ...this.todocrudForm2.value,
        todoId : Date.now().toString()
      }
      this.todocrudForm2.reset()
      this._todocrudservice2.onAddtodo(todoObject)
      .subscribe({
        next: data =>{
          this.emitAddtodo.emit(data)
        },
        error: err =>{
          console.log(err)
        }
      })
    }
  }

  onUpdate(){
    if(this.todocrudForm2.valid){
      let updateobj : Icrud ={
        ...this.todocrudForm2.value,
        todoId : this.todoIdd
      }
      this._todocrudservice2.onUpdate(updateobj)
      this.todocrudForm2.reset()
      this.isInEditMode = false
      this._snackbar.snackbar(`the todoItem with id ${updateobj.todoId} is updated successfully`)
      
    }
  }

}

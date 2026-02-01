import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Icard } from 'src/app/consts/card';
import { CardService } from 'src/app/services/card.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-card-form',
  templateUrl: './card-form.component.html',
  styleUrls: ['./card-form.component.scss']
})
export class CardFormComponent implements OnInit {
@ViewChild('cardForm')cardForm !: NgForm
@Output() emitAddcard : EventEmitter<Icard> = new EventEmitter<Icard>()
isInEditMode : boolean = false
  constructor(
    private _cardservice : CardService,
    private _snackbar: SnackbarService
  ) { }
  idcard !:string
  ngOnInit(): void {
    this._cardservice.editcardobs$
    .subscribe({
      next: data =>{
        this.isInEditMode = true
        this.idcard = data.cardId
        this.cardForm.form.patchValue(data)
      },
      error: err=>{
        console.log(err)
      }
    })
  }

  oncardAdd(){
    if(this.cardForm.valid){
      let cardobj : Icard = {
        ...this.cardForm.value,
        cardId: Date.now().toString()
      }
      this.cardForm.reset()
      this._cardservice.cardadd(cardobj)
      .subscribe({
        next: data =>{
          this.emitAddcard.emit(data)
        }
      })
    }
  }

  onUpdate(){
    if(this.cardForm.valid){
      let updateobj :Icard ={
        ...this.cardForm.value,
        cardId: this.idcard
      }
      this._cardservice.updatecard(updateobj)
      this.cardForm.reset()
      this.isInEditMode=false
      this._snackbar.snackbar(`the card with id ${updateobj.cardId} is updated successfully`)
    }
  }

  trackById(index : number, card:Icard){
    return card.cardId
  }

}

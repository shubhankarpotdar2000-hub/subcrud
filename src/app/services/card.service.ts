import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Icard } from '../consts/card';

@Injectable({
  providedIn: 'root'
})
export class CardService {
cardArr :Array<Icard> = [{
  title: 'card1',
  info : 'oifjns;djsdjjjsdfjie',
  cardId : '987hkh'
},
{
  title: 'card2',
  info   : 'oijjjsdfjie',
  cardId : '98h'
}]
  constructor() { }

  private editcardsub$ : Subject<Icard> = new Subject<Icard>()
  editcardobs$ : Observable<Icard> = this.editcardsub$.asObservable()

  fetchcard(): Observable<Icard[]>{
    return of(this.cardArr)
  }

  cardadd(card : Icard){
    return of(card)
  }

  removecard(id : string){
    let getIndex = this.cardArr.findIndex(t =>t.cardId === id)
    let cardArr = this.cardArr.splice(getIndex,1)
    return of(this.cardArr[0])
  }

  editcard(data : Icard){
    this.editcardsub$.next(data)
  }

  updatecard(card:Icard){
    let getIndex = this.cardArr.findIndex(t=>t.cardId === card.cardId)
    this.cardArr[getIndex] = card
  }
}

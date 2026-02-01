import { Component, OnInit } from '@angular/core';
import { Icard } from 'src/app/consts/card';
import { CardService } from 'src/app/services/card.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-card-dashboard',
  templateUrl: './card-dashboard.component.html',
  styleUrls: ['./card-dashboard.component.scss']
})
export class CardDashboardComponent implements OnInit {
cardArr !:Array<Icard>

  constructor(
    private _cardservice : CardService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._cardservice.fetchcard()
    .subscribe(a =>{
      this.cardArr = a
    })
  }

  getaddcard(addc : Icard){
    this.cardArr.unshift(addc)
    this._snackbar.snackbar(`the card with id ${addc.cardId} is added successfully`)
  }

  trackById(index:number, card: Icard){
    return card.cardId
  }

}

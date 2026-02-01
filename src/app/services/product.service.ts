import { Injectable } from '@angular/core';
import { Iproduct } from '../consts/product';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
productArr :Array<Iproduct> = [
  {
    id: '234',
    pname: 'Laptop',
    price: 55000,
    category: 'Electronics'
  },
  {
    id: '987',
    pname: 'Mobile',
    price: 25000,
    category: 'Electronics'
  },
  {
    id: '7h7',
    pname: 'Shoes',
    price: 3000,
    category: 'Fashion'
  }
];


  constructor() { }

  private editproductsub$: Subject<Iproduct> = new Subject<Iproduct>()
  editproductObs$: Observable<Iproduct> = this.editproductsub$.asObservable()

  fetchdata():Observable<Iproduct[]>{
    return of(this.productArr)
  }

  addproduct(product : Iproduct){
    return of(product)
  }

  getEditproduct(data : Iproduct){
    this.editproductsub$.next(data)
  }

  onUpdate(pro : Iproduct){
    let getIndex = this.productArr.findIndex(t =>t.id === pro.id)
    this.productArr[getIndex] = pro
  }

  onRemovepr(proid : string){
    let getid = this.productArr.findIndex(t =>t.id === proid)
    let productArr = this.productArr.splice(getid , 1)
    return of(productArr)
  }


}

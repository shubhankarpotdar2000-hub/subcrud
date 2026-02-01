import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/consts/product';
import { ProductService } from 'src/app/services/product.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
  productArr :Array<Iproduct> =[]
  constructor(
    private _productservice : ProductService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._productservice.fetchdata().subscribe({
      next : data =>{
        this.productArr = data
      },
      error : err =>{
        console.log(err)
      }
    })
     
  }

  getaddproduct(add : Iproduct){
    this.productArr.unshift(add)
    this._snackbar.snackbar(`the product with id ${add.id} is added successfully`)
  }

}

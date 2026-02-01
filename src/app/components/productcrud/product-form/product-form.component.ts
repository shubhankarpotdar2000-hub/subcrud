import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from 'src/app/consts/product';
import { ProductService } from 'src/app/services/product.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
@ViewChild('productForm')productForm !: NgForm
  isInEditMode:boolean = false
@Output() emitAddproduct : EventEmitter<Iproduct> = new EventEmitter<Iproduct>()
productId !: string
constructor(
  private _productservice : ProductService,
  private _snackbar : SnackbarService
) { }

  ngOnInit(): void {
    this._productservice.editproductObs$
    .subscribe({
      next:data =>{
        this.isInEditMode = true
        this.productId = data.id
        this.productForm.form.patchValue(data)
      },
      error: err =>{
        console.log(err)
      }
    })
  }

  onproductAdd(){
    if(this.productForm.valid){
      let addobj:Iproduct = {
        ...this.productForm.value,
        id: Date.now().toString()
      }
      this._productservice.addproduct(addobj)
      .subscribe({
        next: data =>{
          this.emitAddproduct.emit(data)
        }
      })
    }
  }

  onUpdateproduct(){
    if(this.productForm.valid){
      let updateobj : Iproduct = {
        ...this.productForm.value,
        id : this.productId
      }
      this._productservice.onUpdate(updateobj)
      this.productForm.reset()
      this.isInEditMode = false
      this._snackbar.snackbar(`the product with id ${updateobj.id} is updated successfully`)
    }
  }

}

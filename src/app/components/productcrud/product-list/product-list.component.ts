import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Iproduct } from 'src/app/consts/product';
import { ProductService } from 'src/app/services/product.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  @Input()productInfo !: Array<Iproduct>
  constructor(
    private _productservice : ProductService,
    private _matDialog : MatDialog,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }


  onEdit(edit: Iproduct){
    this._productservice.getEditproduct(edit)
  }

  onRemoveproduct(id:string){
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you sure you want to remove this product with id <strong> ${id} </strong> ?`
    matConfig.width = '400px'
    let matref = this._matDialog.open(GetconfirmComponent, matConfig)
    matref.afterClosed()
    .subscribe((res:boolean)=>{
      if(res){
        this._productservice.onRemovepr(id)
        this._snackbar.snackbar(`the product with id ${id} is removed successfully`)
      }
    })
  }




  trackById(index:number, product: Iproduct){
    return product.id
  }

}

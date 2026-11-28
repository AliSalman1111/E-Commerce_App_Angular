import { Product } from './../../core/models/ptoducts/product.interface';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { IProductService } from '../../core/services/products/iproduct.service';
import { ProductResponse } from '../../core/models/ptoducts/product.interface';
import { Observable } from 'rxjs';
import { CardComponant } from '../../shared/componants/card/card.componant';
import {NgxPaginationModule, PaginationInstance} from 'ngx-pagination';

@Component({
  selector: 'app-products',
  imports: [CardComponant,NgxPaginationModule],
  templateUrl: './products.componant.html',
  styleUrl: './products.componant.css',
})
export class ProductsComponant implements OnInit {


  private readonly iProductService=inject(IProductService);

  Products:WritableSignal<Product[]> =signal<Product[]>([]);

  pagination:PaginationInstance=
    { id: 'some_id',
     itemsPerPage: 40,
    currentPage: 1,
    totalItems: 0 }
  

  ngOnInit(): void {
    
   this.getAllProduct()

  }

  


  getAllProduct():void{
     this.iProductService.getProducts(this.pagination.currentPage,this.pagination.itemsPerPage).subscribe( {

      next:(res)=>{
       // console.log(res.data);

       this.pagination.totalItems=res.results

        this.Products.set(res.data);

      }
,
      error:(err)=>{
        console.log(err); 
      }


  })
  }

pageChanged(page:number):void{

this.pagination.currentPage=page;


this.getAllProduct()


}

}

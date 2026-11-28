import { error } from 'node:console';
import { Component, inject, Input } from '@angular/core';
import { Product } from '../../../core/models/ptoducts/product.interface';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../features/cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.componant.html',
  styleUrl: './card.componant.css',
})
export class CardComponant {

@Input() cardProduct:Product={} as Product

private readonly cartService=inject(CartService)
private readonly  toastrService = inject(ToastrService);


addItemToCard(id:string){

this.cartService.addToCart(id).subscribe({
  next:(res)=>{

    if(res.status==='success'){
      
this.cartService.totalItems.set(res.numOfCartItems);
      

this.toastrService.success(res.message,'FreshCart')

    }

  },
error:(error)=>{

  console.log(error)
}

})


}


}

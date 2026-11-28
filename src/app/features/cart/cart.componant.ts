import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CartService } from './services/cart.service';
import { ICartItems } from './models/icart-items.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.componant.html',
  styleUrl: './cart.componant.css',
})
export class CartComponant implements OnInit {

  private readonly cartService=inject(CartService)

  ItemsList:WritableSignal<ICartItems>=signal<ICartItems>({} as ICartItems );

  ngOnInit(): void {


    this.cartService.getUserCart().subscribe({

      next:(res)=>{

        if(res.status==='success'){

      this.ItemsList.set(res.data);
         
        }

      },
error:(err)=>{
console.log(err)
}



    })

    
  }


  removeProductFromCart(id:string):void{

    this.cartService.deleteItemFromCart(id).subscribe({


      next:(res)=>{
  if(res.status==='success'){

      this.ItemsList.set(res.data);

     // console.log(res)
         
        }

      },
   
      error:(error)=>{
        console.log(error)
      }
    })

  }

  updateProduct(id:string , count:number):void{

    this.cartService.updateItem(id,count).subscribe({

      next:(res)=>{
        if(res.status==='success'){

      this.ItemsList.set(res.data);

     // console.log(res)
         
        }
      }
    })

  }




}

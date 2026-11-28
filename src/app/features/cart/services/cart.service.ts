import { platformBrowser } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, WritableSignal, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { IcartResponse } from '../models/icart.interface';
import { ICartItemsResponse } from '../models/icart-items.interface';
import { PaymentDetailsResponse } from '../models/payment-details.interface';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class CartService {


  totalItems:WritableSignal<number>=signal<number>(0);

  
  private readonly httpClient=inject(HttpClient)
  private readonly plat=inject(PLATFORM_ID)

  myheaders:object={};

constructor(){
  if(isPlatformBrowser(this.plat)){

    this.myheaders={
  headers:{
    token:localStorage.getItem('token')!
     }
    }


  
}
}

  addToCart(id:string):Observable<IcartResponse>{

    return this.httpClient.post<IcartResponse>(environment.base_url+'cart',
      {
    productId: id
      },
   this.myheaders
    )
  }


  getUserCart():Observable<ICartItemsResponse>{

    return this.httpClient.get<ICartItemsResponse>(environment.base_url+'cart',
     this.myheaders
    )


  }

  deleteItemFromCart(id:string):Observable<ICartItemsResponse>{

   return this.httpClient.delete<ICartItemsResponse>(environment.base_url+`cart/${id}`,

   this.myheaders
   )

  }


  updateItem(id:string,count:number):Observable<ICartItemsResponse>{

    return this.httpClient.put<ICartItemsResponse>(environment.base_url+`cart/${id}`,
      {
    count: count
}
,
this.myheaders
    )
  }

checkoutSession(cartId:string | null,checkoutData:object):Observable<PaymentDetailsResponse>{
  return this.httpClient.post<PaymentDetailsResponse>(environment.base_url+`orders/checkout-session/${cartId}?url=${environment.app_url}`,

    checkoutData
    ,
this.myheaders
  )
  
}



paymentCash(cartId:string | null,checkoutData:object):Observable<any>{
  return this.httpClient.post<any>(environment.base_url+`orders/${cartId}`,

    checkoutData
    ,
this.myheaders
  )
  
}

// createCashOrder(
//   cartId: string | null,
//   checkoutData: object
// ): Observable<any> {

//   return this.httpClient.post(
//     environment.base_url + `orders/${cartId}`,
//     checkoutData,
//     this.myheaders
//   );

// }



}


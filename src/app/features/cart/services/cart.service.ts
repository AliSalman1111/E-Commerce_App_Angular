import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { IcartResponse } from '../models/icart.interface';
import { ICartItemsResponse } from '../models/icart-items.interface';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  private readonly httpClient=inject(HttpClient)


  addToCart(id:string):Observable<IcartResponse>{

    return this.httpClient.post<IcartResponse>(environment.base_url+'cart',
      {
    productId: id
      },
    {
  headers:{
    token:localStorage.getItem('token')!
     }
    }
    )
  }


  getUserCart():Observable<ICartItemsResponse>{

    return this.httpClient.get<ICartItemsResponse>(environment.base_url+'cart',
      {
         headers:{
    token:localStorage.getItem('token')!
     }
      }
    )


  }

  deleteItemFromCart(id:string):Observable<ICartItemsResponse>{

   return this.httpClient.delete<ICartItemsResponse>(environment.base_url+`cart/${id}`,

        {
         headers:{
    token:localStorage.getItem('token')!
     }
      }
   )

  }


  updateItem(id:string,count:number):Observable<ICartItemsResponse>{

    return this.httpClient.put<ICartItemsResponse>(environment.base_url+`cart/${id}`,
      {
    count: count
}
,
 {
         headers:{
    token:localStorage.getItem('token')!
     }
      }
    )
  }




}

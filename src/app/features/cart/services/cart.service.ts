import { platformBrowser } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, WritableSignal, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { IcartResponse } from '../models/icart.interface';
import { ICartItemsResponse } from '../models/icart-items.interface';
import { PaymentDetailsResponse } from '../models/payment-details.interface';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class CartService {


  totalItems:WritableSignal<number>=signal<number>(0);

  
  private readonly httpClient = inject(HttpClient);
  private readonly plat = inject(PLATFORM_ID);

  private getHeaders(): { headers?: { token: string } } {
    if (isPlatformBrowser(this.plat)) {
      const token = localStorage.getItem('token');
      if (token) {
        return {
          headers: {
            token,
          },
        };
      }
    }
    return {};
  }

  addToCart(id: string): Observable<IcartResponse> {
    return this.httpClient.post<IcartResponse>(
      environment.base_url + 'cart',
      {
        productId: id,
      },
      this.getHeaders()
    );
  }


  getUserCart(): Observable<ICartItemsResponse> {
    return this.httpClient.get<ICartItemsResponse>(
      environment.base_url + 'cart',
      this.getHeaders()
    );
  }

  deleteItemFromCart(id: string): Observable<ICartItemsResponse> {
    return this.httpClient.delete<ICartItemsResponse>(
      environment.base_url + `cart/${id}`,
      this.getHeaders()
    );
  }

  updateItem(id: string, count: number): Observable<ICartItemsResponse> {
    return this.httpClient.put<ICartItemsResponse>(
      environment.base_url + `cart/${id}`,
      {
        count: count,
      },
      this.getHeaders()
    );
  }

  checkoutSession(cartId: string | null, checkoutData: object): Observable<PaymentDetailsResponse> {
    const returnUrl = isPlatformBrowser(this.plat)
      ? window.location.origin
      : environment.app_url;

    return this.httpClient.post<PaymentDetailsResponse>(
      environment.base_url + `orders/checkout-session/${cartId}?url=${returnUrl}`,
      checkoutData,
      this.getHeaders()
    );
  }

  paymentCash(cartId: string | null, checkoutData: object): Observable<any> {
    return this.httpClient.post<any>(
      environment.base_url + `orders/${cartId}`,
      checkoutData,
      this.getHeaders()
    );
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


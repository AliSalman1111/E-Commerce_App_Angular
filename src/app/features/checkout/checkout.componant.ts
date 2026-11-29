import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../cart/services/cart.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.componant.html',
  styleUrl: './checkout.componant.css',
})
export class CheckoutComponant implements OnInit {

  paymentMethod: 'visa' | 'cash' = 'visa';

  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);


  private readonly activatedRoute=inject(ActivatedRoute);
  private readonly cartService=inject(CartService);

  cartId:string | null=null;
  isLoading: WritableSignal<boolean> = signal(false);

ngOnInit(): void {
  this.getcartId();
}

checkoutForm:FormGroup=new FormGroup({
  shippingAddress:new FormGroup({

    details: new FormControl (null,[Validators.required]),
    phone:new FormControl (null,[Validators.required]),
    city:new FormControl (null,[Validators.required]),
    
    



  })
})

onSubmitCeckout(paymentMethod: 'visa' | 'cash'): void {

  if (this.isLoading()) {
    return;
  }

  if (this.checkoutForm.invalid) {
    this.checkoutForm.markAllAsTouched();
    return;
  }

  this.isLoading.set(true);

  if (paymentMethod === 'visa') {

    this.cartService.checkoutSession(
      this.cartId,
      this.checkoutForm.value
    ).subscribe({
      next: (res) => {
        if (res.status === 'success' && res.session?.url) {
          if (isPlatformBrowser(this.platformId)) {
            sessionStorage.setItem('pendingVisaCheckout', 'true');
            if (this.cartId) {
              sessionStorage.setItem('pendingVisaCartId', this.cartId);
            }
            window.location.href = res.session.url;
          }
        } else {
          this.isLoading.set(false);
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        Swal.fire({
          icon: 'error',
          title: 'Payment Failed',
          text: err?.error?.message || 'Unable to start checkout session.',
        });
      }
    });

  } else if (paymentMethod === 'cash') {

    this.cartService.paymentCash(
      this.cartId,
      this.checkoutForm.value
    ).subscribe({
      next: (res) => {
        console.log('Cash response:', res);
        this.isLoading.set(false);
        const orderNumber = res?.data?.id ?? res?.data?._id ?? '';
        Swal.fire({
          icon: 'success',
          title: 'Order Placed Successfully!',
          text: orderNumber ? `Your order number is ${orderNumber}` : '',
          showConfirmButton: false,
          timer: 2000
        }).then(() => {
          this.cartService.totalItems.set(0);

          this.router.navigate(['/allorders']);

        });
      },
      error: (err) => {
        this.isLoading.set(false);
        Swal.fire({
          icon: 'error',
          title: 'Order Failed',
          text: err?.error?.message || 'Unable to place your order.',
        });
      }
    });

  }

}
getcartId():void{
  this.activatedRoute.paramMap.subscribe({
    next:(urlprams)=>{

      console.log(urlprams.get('id'))
this.cartId=urlprams.get('id');
    }
  })
}






}

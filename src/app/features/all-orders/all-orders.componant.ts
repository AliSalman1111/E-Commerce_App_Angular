import { Component, DestroyRef, inject, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { jwtDecode } from 'jwt-decode';
import { CartService } from '../cart/services/cart.service';
import { OrdersService } from './services/orders.service';

@Component({
  selector: 'app-all-orders',
  imports: [],
  templateUrl: './all-orders.componant.html',
  styleUrl: './all-orders.componant.css',
})


export class AllOrdersComponant implements OnInit {

  private readonly ordersService = inject(OrdersService);
  private readonly cartService = inject(CartService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  orders: WritableSignal<any[]> = signal<any[]>([]);
  isLoading: WritableSignal<boolean> = signal<boolean>(false);
  isConfirmingPayment: WritableSignal<boolean> = signal<boolean>(false);

  private userId: string | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.destroyRef.onDestroy(() => {
      if (this.retryTimer) {
        clearTimeout(this.retryTimer);
      }
    });

    if (isPlatformBrowser(this.platformId)) {
      this.userId = this.getUserId();

      if (this.userId) {
        const pendingVisa = sessionStorage.getItem('pendingVisaCheckout') === 'true';
        const pendingCartId = sessionStorage.getItem('pendingVisaCartId');

        if (pendingVisa) {
          this.isConfirmingPayment.set(true);
          this.waitForVisaOrder(this.userId, pendingCartId, 0);
        } else {
          this.getUserOrders(this.userId);
        }
      }
    }
  }

  private getUserId(): string | null {
    const token = localStorage.getItem('token');

    if (!token) return null;

    try {
      const payload = jwtDecode<{ id?: string }>(token);
      return payload.id ?? null;
    } catch {
      return null;
    }
  }

  private clearPendingVisa(): void {
    sessionStorage.removeItem('pendingVisaCheckout');
    sessionStorage.removeItem('pendingVisaCartId');
    this.isConfirmingPayment.set(false);
  }

  private waitForVisaOrder(userId: string, pendingCartId: string | null, attempt: number): void {
    const maxAttempts = 8;
    const retryDelayMs = 1500;

    if (attempt === 0) {
      this.getUserOrders(userId);
    }

    this.cartService.getUserCart().subscribe({
      next: (cartRes) => {
        const samePendingCartStillExists =
          !!cartRes?.data?._id &&
          (!pendingCartId || cartRes.data._id === pendingCartId) &&
          cartRes.numOfCartItems > 0;

        if (!samePendingCartStillExists) {
          this.cartService.totalItems.set(cartRes?.numOfCartItems ?? 0);
          this.clearPendingVisa();
          this.getUserOrders(userId);
          return;
        }

        if (attempt < maxAttempts) {
          this.retryTimer = setTimeout(() => {
            this.waitForVisaOrder(userId, pendingCartId, attempt + 1);
          }, retryDelayMs);
        } else {
          this.clearPendingVisa();
          this.getUserOrders(userId);
        }
      },
      error: () => {
        // Cart was deleted once the Stripe webhook completed the order
        this.cartService.totalItems.set(0);
        this.clearPendingVisa();
        this.getUserOrders(userId);
      },
    });
  }

  refreshOrders(): void {
    if (this.userId) {
      this.getUserOrders(this.userId);
    }
  }

  getUserOrders(id: string): void {
    this.isLoading.set(true);

    this.ordersService.getUserOrsers(id).subscribe({
      next: (res) => {
        console.log('User Orders:', res);
        this.orders.set(Array.isArray(res) ? res : []);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.log('Error fetching orders:', err);
        this.isLoading.set(false);
      },
    });
  }

}
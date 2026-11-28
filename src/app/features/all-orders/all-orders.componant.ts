import { Component, inject, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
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
  private readonly platformId = inject(PLATFORM_ID);

  orders: WritableSignal<any[]> = signal<any[]>([]);

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {

      const userId = this.getUserId();

      if (userId) {
        this.getUserOrders(userId);
      }

    }

  }

  private getUserId(): string | null {

    const token = localStorage.getItem('token');

    if (!token) return null;

    const payload = JSON.parse(atob(token.split('.')[1]));

    return payload.id;

  }

  getUserOrders(id: string): void {

    this.ordersService.getUserOrsers(id).subscribe({

      next: (res) => {
        console.log('User Orders:', res);
        this.orders.set(res)
      },

      error: (err) => {
        console.log('Error fetching orders:', err);
      }

    });

  }

}
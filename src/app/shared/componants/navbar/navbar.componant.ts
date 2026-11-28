import { FlowbiteService } from './../../../core/services/flowbites/flowbits.service';
import { Component, computed, inject, Input, PLATFORM_ID, Signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../../core/auth/service/athontication/auth.service';
import { CartComponant } from '../../../features/cart/cart.componant';
import { CartService } from '../../../features/cart/services/cart.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink ,RouterLinkActive],
  templateUrl: './navbar.componant.html',
  styleUrl: './navbar.componant.css',
})
export class NavbarComponant {

  @Input({required:true}) islogin!: boolean;

  private readonly authService=inject(AuthService);
  private readonly cartService=inject(CartService);
  private readonly platformId=inject(PLATFORM_ID);

  count:Signal<number>=computed(()=>this.cartService.totalItems())

   constructor(private FlowbiteService: FlowbiteService) {}

  ngOnInit(): void {
    this.FlowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

// this.totalNumber()

  if (isPlatformBrowser(this.platformId) && this.islogin && localStorage.getItem('token')) {
    this.totalNumber();
  }

}


totalNumber():void{
this.cartService.getUserCart().subscribe({

  next:(res)=>[
     this.cartService.totalItems.set(res.numOfCartItems)    
  ],
  error:()=>{
     this.cartService.totalItems.set(0);
  }



})

}

signOut(): void {
  this.closeNavbar();
  this.cartService.totalItems.set(0);
  this.authService.userSignOut();
}

isMenuOpen: boolean = false;

toggleNavbar(): void {
  this.isMenuOpen = !this.isMenuOpen;
}

closeNavbar(): void {
  this.isMenuOpen = false;
}
}

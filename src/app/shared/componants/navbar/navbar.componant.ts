import { FlowbiteService } from './../../../core/services/flowbites/flowbits.service';
import { Component, inject, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../../core/auth/service/athontication/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink ,RouterLinkActive],
  templateUrl: './navbar.componant.html',
  styleUrl: './navbar.componant.css',
})
export class NavbarComponant {

  @Input({required:true}) islogin!: boolean;

  private readonly authService=inject(AuthService);


   constructor(private FlowbiteService: FlowbiteService) {}

  ngOnInit(): void {
    this.FlowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

}


signOut():void{
  this.authService.userSignOut()
}
}

import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { BrandsService } from './service/brands.service';
import { IBrands } from './models/ibrands.interface';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.componant.html',
  styleUrl: './brands.componant.css',
})
export class BrandsComponant implements OnInit {

  private readonly brandsService=inject(BrandsService);
  
  brandsList:WritableSignal<IBrands[]>=signal<IBrands[]>([])


  ngOnInit(): void {
    this.brandsService.getBrands().subscribe({

      next:(res)=>{
        this.brandsList.set(res.data)
      }




    })
  }



}

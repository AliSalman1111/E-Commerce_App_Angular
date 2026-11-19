import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoryService } from '../../core/services/categories/category.service';
import { ICategory } from '../../core/models/categories/icategory.interface';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.componant.html',
  styleUrl: './categories.componant.css',
})
export class CategoriesComponant implements OnInit {

  private readonly categoryService=inject(CategoryService);

  categoryList:WritableSignal<ICategory[]>=signal<ICategory[]>([]);


  ngOnInit(): void {

    this.categoryService.getCategories().subscribe({

      next:(res)=>{
         this.categoryList.set(res.data);
      }




    })
    
  }



}

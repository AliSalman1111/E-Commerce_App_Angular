import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { IBrands, IBrandsResponce } from '../models/ibrands.interface';

@Injectable({
  providedIn: 'root',
})
export class BrandsService {


  private readonly httpClient= inject(HttpClient);


  getBrands():Observable<IBrandsResponce>{

    return this.httpClient.get<IBrandsResponce>(environment.base_url+'brands');
  }
  
}

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class OrdersService {

  private readonly httpClient=inject(HttpClient);



getUserOrsers(id: string): Observable<any> {
  return this.httpClient.get<any>(
    `${environment.base_url}orders/user/${id}?t=${Date.now()}`
  );
}
  

}

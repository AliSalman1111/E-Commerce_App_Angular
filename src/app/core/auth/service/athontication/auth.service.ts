import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { Iuser, IuserResponce } from '../../models/iuser.interface';
import { jwtDecode } from "jwt-decode";
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

private readonly httpClient=inject(HttpClient);
private readonly router=inject(Router);


sendRegisterData( userData:object):Observable<IuserResponce>{

 return this.httpClient.post<IuserResponce>( environment.base_url+'auth/signup',userData)

}

  sendLoginData( userData:object):Observable<IuserResponce>{

 return this.httpClient.post<IuserResponce>( environment.base_url+'auth/signin',userData)

}

UserToken():void{
const token = localStorage.getItem('token') !;

const decoded = jwtDecode(token);

console.log(decoded);

}


userSignOut(): void {
  localStorage.removeItem('token');

  console.log('Token after logout:', localStorage.getItem('token'));

  this.router.navigate(['/login']);
}



}

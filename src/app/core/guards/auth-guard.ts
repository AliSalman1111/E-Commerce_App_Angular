import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { platformBrowser } from '@angular/platform-browser';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

const id=inject(PLATFORM_ID)

const router=inject(Router)





if(isPlatformBrowser(id)){

  if(localStorage.getItem('token')){
    return true ;
  }

else{
 return router.parseUrl('/login')
}


}

return true

};

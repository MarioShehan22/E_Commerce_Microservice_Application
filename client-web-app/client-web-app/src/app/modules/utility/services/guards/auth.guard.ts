import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {SnackbarService} from "../alerts/snackbar.service";
import {CookieManagerService} from "../cookie/cookie-manager.service";

export const authGuard: CanActivateFn = (route, state) => {
  let cookieService = inject(CookieManagerService);
  let routerService = inject(Router);
  let snackbarService = inject(SnackbarService);
  if (!cookieService.isTokenExists()) {
    snackbarService.openWarningSnackbar('Please login','Close')
    routerService.navigateByUrl('/login');
    return false;
  }else{
    return true;
  }

};

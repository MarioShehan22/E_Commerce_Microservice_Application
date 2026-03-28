import {HttpErrorResponse, HttpInterceptorFn, HttpResponse} from '@angular/common/http';
import {catchError, tap, throwError} from "rxjs";
import {inject} from "@angular/core";
import {CookieManagerService} from "../services/cookies/cookie-manager.service";
import {LoadingStatusService} from "../services/status-management/loading-status.service";

export const httpManagerInterceptor: HttpInterceptorFn = (req, next) => {

  let cookieManagerService = inject(CookieManagerService);
  let loadingStatusService = inject(LoadingStatusService);

  loadingStatusService.loadingState.next(true);

  if (cookieManagerService.isTokenExists()) {
    const token = cookieManagerService.getToken();
    console.log(token);
    console.log("interceptor Woks");
    req = req.clone({
      headers: req.headers.set('Authorization', token),
    });
  }

  return next(req).pipe(
    tap(event => {//Did a request come?
      if (event instanceof HttpResponse && event.status>=200){//After arriving from a request ?
        loadingStatusService.loadingState.next(false);
      }
    }),
    catchError((error: HttpErrorResponse) => {
      loadingStatusService.loadingState.next(false);
      console.log(error);
      // error manage
      return throwError(() => error.error);
    }),
  );
};

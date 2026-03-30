import {HttpErrorResponse, HttpInterceptorFn, HttpResponse} from '@angular/common/http';
import {LoadingStatusService} from "../services/loading-status.service";
import {inject} from "@angular/core";
import {CookieManagerService} from "../services/cookie-manager.service";
import {catchError, tap, throwError} from "rxjs";

export const httpManagerInterceptor: HttpInterceptorFn = (req, next) => {

  const cookieManagerService = inject(CookieManagerService);
  const loadingStatusService = inject(LoadingStatusService);

  loadingStatusService.loadingState.next(true);

  if (cookieManagerService.isTokenExists()) {
    const token = cookieManagerService.getToken();

    req = req.clone({
      headers: req.headers.set(
        'Authorization',
        `Bearer ${token}`
      ),
    });
  }

  return next(req).pipe(
    tap(event => {
      if (event instanceof HttpResponse && event.status >= 200) {
        loadingStatusService.loadingState.next(false);
      }
    }),
    catchError((error: HttpErrorResponse) => {
      loadingStatusService.loadingState.next(false);
      console.log(error);
      return throwError(() => error.error);
    }),
  );
};

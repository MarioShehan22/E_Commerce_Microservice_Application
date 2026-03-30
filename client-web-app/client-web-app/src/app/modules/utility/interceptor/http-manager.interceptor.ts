import {HttpErrorResponse, HttpInterceptorFn, HttpResponse} from '@angular/common/http';
import {inject} from "@angular/core";
import {catchError, tap, throwError} from "rxjs";
import {CookieManagerService} from "../services/cookie/cookie-manager.service";
import {LoadingStatusService} from "../services/loading/loading-status.service";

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

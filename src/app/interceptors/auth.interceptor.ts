import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth/auth.service';

/**
 * Interceptor che aggiunge il token Authorization alle richieste in produzione.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.production) return next(req);

  const auth = inject(AuthService);
  const token = auth.getToken();

  if (!token) return next(req);

  const cloned = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` },
  });

  return next(cloned);
};

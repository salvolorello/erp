import {Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

/**
 * Servizio per la gestione del token di autenticazione.
 * In prod l'interceptor usa questo token per le richieste API.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  /** Token simulato — in produzione verrebbe da login/refresh */
  getToken(): string | null {
    if (!environment.production) return null;
    return localStorage.getItem('auth_token') ?? 'fake-jwt-token-for-demo';
  }
}

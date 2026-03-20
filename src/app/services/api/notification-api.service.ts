import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { ServerResponse } from '../../models/api/server-response.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NotificationApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  private readonly jsonSuffix = environment.useLocalJson ? '.json' : '';

  /** Numero notifiche non lette */
  getCount() {
    return this.http.get<ServerResponse<number>>(
      `${this.baseUrl}/notifications${this.jsonSuffix}`
    );
  }
}

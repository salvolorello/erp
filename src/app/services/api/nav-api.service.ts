import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { NavSection } from '../../components/sidebar/sidebar.model';
import type { ServerResponse } from '../../models/api/server-response.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NavApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  private readonly jsonSuffix = environment.useLocalJson ? '.json' : '';

  /** Sezioni di navigazione con route e badge (da API) */
  getNav() {
    return this.http.get<ServerResponse<NavSection[]>>(
      `${this.baseUrl}/nav${this.jsonSuffix}`
    );
  }
}

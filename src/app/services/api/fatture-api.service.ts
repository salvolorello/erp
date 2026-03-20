import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Fattura } from '../../models/fattura/fattura.model';
import type { ServerResponse } from '../../models/api/server-response.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FattureApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  private readonly jsonSuffix = environment.useLocalJson ? '.json' : '';

  getFatture() {
    return this.http.get<ServerResponse<Fattura[]>>(
      `${this.baseUrl}/fatture${this.jsonSuffix}`
    );
  }
}

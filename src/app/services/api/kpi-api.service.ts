import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Kpi } from '../../models/kpi/kpi.model';
import type { ServerResponse } from '../../models/api/server-response.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class KpiApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  private readonly jsonSuffix = environment.useLocalJson ? '.json' : '';

  getKpi() {
    return this.http.get<ServerResponse<Kpi[]>>(
      `${this.baseUrl}/kpi${this.jsonSuffix}`
    );
  }
}

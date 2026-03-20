import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { User } from '../../models/user/user.model';
import type { ServerResponse } from '../../models/api/server-response.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UserApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  private readonly jsonSuffix = environment.useLocalJson ? '.json' : '';

  getCurrentUser() {
    return this.http.get<ServerResponse<User>>(
      `${this.baseUrl}/user${this.jsonSuffix}`
    );
  }
}

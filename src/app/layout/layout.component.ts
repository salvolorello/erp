import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { ExoSidebarComponent } from '../components/sidebar';
import { ExoTopbarComponent } from '../components/topbar';
import { catchError, map, of } from 'rxjs';
import { UserApiService } from '../services/api/user-api.service';
import { NotificationApiService } from '../services/api/notification-api.service';
import { MailApiService } from '../services/api/mail-api.service';
import type { User } from '../models/user/user.model';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [ExoSidebarComponent, ExoTopbarComponent, RouterOutlet],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent {
  private readonly userApi = inject(UserApiService);
  private readonly notificationApi = inject(NotificationApiService);
  private readonly mailApi = inject(MailApiService);

  protected readonly user = toSignal(
    this.userApi.getCurrentUser().pipe(
      map((res) => res.data),
      catchError(() => of(null))
    ),
    { initialValue: null as User | null }
  );

  protected readonly notificationCount = toSignal(
    this.notificationApi.getCount().pipe(
      map((res) => res.data),
      catchError(() => of(0))
    ),
    { initialValue: 0 }
  );

  protected readonly mailCount = toSignal(
    this.mailApi.getCount().pipe(
      map((res) => res.data),
      catchError(() => of(0))
    ),
    { initialValue: 0 }
  );
}

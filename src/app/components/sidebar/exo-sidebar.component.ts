import { Component, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { catchError, map, of, startWith } from 'rxjs';
import type { User } from '../../models/user/user.model';
import type { NavSection } from './sidebar.model';
import { NavApiService } from '../../services/api/nav-api.service';
import { ExoLogoMarkComponent } from './logo-mark';
import { ExoNavItemComponent } from './nav-item';
import { ExoUserRowComponent } from './user-row';

@Component({
  selector: 'app-exo-sidebar',
  standalone: true,
  imports: [MatIconModule, MatListModule, ExoLogoMarkComponent, ExoNavItemComponent, ExoUserRowComponent],
  templateUrl: './exo-sidebar.component.html',
  styleUrl: './exo-sidebar.component.scss',
})
export class ExoSidebarComponent {
  private readonly navApi = inject(NavApiService);

  /** Utente corrente (per footer) */
  user = input<User | null>(null);

  /** Sezioni di navigazione (da API: route + badge) */
  protected readonly navSections = toSignal(
    this.navApi.getNav().pipe(
      map((res) => res.data),
      catchError(() => of<NavSection[]>([])),
      startWith<NavSection[]>([])
    ),
    { initialValue: [] as NavSection[] }
  );

  protected getAvatarInitials(user: User): string {
    return `${user.nome.charAt(0)}${user.cognome.charAt(0)}`.toUpperCase();
  }
}

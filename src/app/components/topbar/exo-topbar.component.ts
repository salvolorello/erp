import { Component, input } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import type { User } from '../../models/user/user.model';
import { ExoTopbarIconButtonComponent } from './icon-button/exo-topbar-icon-button.component';
import { ExoUserChipComponent } from './user-chip/exo-user-chip.component';

/**
 * ExoERP Topbar — Design System 2.3
 * Page Title (Syne 17px) | Actions (Icon Button, Separator, User Chip)
 */
@Component({
  selector: 'app-exo-topbar',
  standalone: true,
  imports: [MatDividerModule, ExoTopbarIconButtonComponent, ExoUserChipComponent],
  templateUrl: './exo-topbar.component.html',
  styleUrls: ['./exo-topbar.component.scss'],
})
export class ExoTopbarComponent {
  /** Titolo pagina (Syne 17px 700) */
  title = input<string>('');

  /** Sottotitolo (Inter 12.5px 400, --muted) */
  subtitle = input<string>('');

  /** Utente corrente (per User Chip) */
  user = input<User | null>(null);

  /** Numero notifiche non lette (da API) */
  notificationCount = input<number>(0);

  /** Numero messaggi non letti (da API) */
  mailCount = input<number>(0);

  protected getAvatarInitials(user: User): string {
    return `${user.nome.charAt(0)}${user.cognome.charAt(0)}`.toUpperCase();
  }
}

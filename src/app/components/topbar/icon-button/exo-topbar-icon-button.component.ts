import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ExoNotifDotComponent } from '../notif-dot/exo-notif-dot.component';

/**
 * ExoERP Topbar Icon Button — Design System 2.3
 * 36×36px, border-radius 50%, transparent default, surface-2 on hover
 * Stati: Default, Hover
 */
@Component({
  selector: 'app-exo-topbar-icon-button',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, ExoNotifDotComponent],
  templateUrl: './exo-topbar-icon-button.component.html',
  styleUrl: './exo-topbar-icon-button.component.scss',
})
export class ExoTopbarIconButtonComponent {
  /** Nome icona Material (es. "search", "notifications") */
  icon = input.required<string>();

  /** Aria-label per accessibilità */
  ariaLabel = input<string>('');

  /** Mostra dot notifica (rosso) */
  hasNotif = input<boolean>(false);

  /** Mostra badge numerico (max 2 cifre) */
  hasBadge = input<boolean>(false);

  /** Valore badge (es. "2") */
  badgeValue = input<string | number>('');
}

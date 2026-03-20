import { Component, input } from '@angular/core';

export type ExoNavBadgeVariant = 'default' | 'warn';

/**
 * ExoERP Nav Badge — Design System 2.2
 * JetBrains Mono 10px bold, padding 2px 8px
 * Stati: Default (blue), Warn (orange)
 */
@Component({
  selector: 'app-exo-nav-badge',
  standalone: true,
  templateUrl: './exo-nav-badge.component.html',
  styleUrls: ['./exo-nav-badge.component.scss'],
})
export class ExoNavBadgeComponent {
  /** Valore badge (es. "23", "5") */
  value = input<string | number>('');

  /** Variante: default (blue) | warn (orange) */
  variant = input<ExoNavBadgeVariant>('default');
}

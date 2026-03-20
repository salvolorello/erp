import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { ExoNavBadgeComponent } from '../nav-badge/exo-nav-badge.component';
import type { ExoNavBadgeVariant } from '../nav-badge/exo-nav-badge.component';

/**
 * ExoERP Nav Item — Design System 2.2
 * Icon | Label | Badge — Padding 11px 14px, gap 12px, border-radius 8px
 * Stati: Default, Hover (barra cyan sinistra), Active
 */
@Component({
  selector: 'app-exo-nav-item',
  standalone: true,
  imports: [MatListModule, MatIconModule, RouterLink, RouterLinkActive, ExoNavBadgeComponent],
  templateUrl: './exo-nav-item.component.html',
  styleUrls: ['./exo-nav-item.component.scss'],
})
export class ExoNavItemComponent {
  /** Nome icona Material (es. "dashboard", "receipt") */
  icon = input<string | undefined>(undefined);

  /** Label del link */
  label = input.required<string>();

  /** Route (routerLink) */
  route = input.required<string>();

  /** Badge opzionale */
  badge = input<string | number | undefined>(undefined);

  /** Variante badge: default | warn */
  badgeVariant = input<ExoNavBadgeVariant>('default');
}

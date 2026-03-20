import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

export type ExoButtonVariant = 'primary' | 'ghost' | 'icon-btn' | 'icon-act';

/**
 * ExoERP Button — Design System 3.3
 * Material base (ripple, focus, a11y) + token ExoERP
 * Varianti: primary (CTA), ghost (secondario), icon-btn (topbar), icon-act (row)
 */
@Component({
  selector: 'app-button',
  standalone: true,
  imports: [MatButtonModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ExoButtonComponent {
  /** Variante: primary | ghost | icon-btn | icon-act */
  variant = input<ExoButtonVariant>('primary');

  /** Per icon-btn: mostra dot notifica */
  hasNotif = input<boolean>(false);

  /** Per icon-btn: mostra badge numerico */
  hasBadge = input<boolean>(false);

  /** Valore badge (es. "2") */
  badgeValue = input<string | number>('');

  /** Disabilitato */
  disabled = input<boolean>(false);

  /** Tipo button (submit, button) */
  type = input<string>('button');

  /** Aria-label per accessibilità (icon buttons) */
  ariaLabel = input<string | null>(null);

  protected get isIconVariant(): boolean {
    return this.variant() === 'icon-btn' || this.variant() === 'icon-act';
  }
}

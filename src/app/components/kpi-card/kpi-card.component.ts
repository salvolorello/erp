import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

export type KpiCardVariant = 'green' | 'orange' | 'red';
export type KpiTrendDirection = 'up' | 'down';
export type KpiIconType = 'document' | 'check' | 'wait' | 'warning';

/** Mappa icon type → Material Icons name */
const MATERIAL_ICON_MAP: Record<KpiIconType, string> = {
  document: 'description',
  check: 'check_circle',
  wait: 'pending',
  warning: 'warning',
};

/**
 * KPI Card — Design System 3.1
 * Larghezza: min-width 220px, flex 1 1 — il parent deve usare flex flex-wrap gap 16px.
 */
@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  templateUrl: './kpi-card.component.html',
  styleUrl: './kpi-card.component.scss',
})
export class KpiCardComponent {
  /** Valore principale (es. "248" o "€ 184.320") */
  value = input.required<string | number>();

  /** Label della metrica (es. "FATTURE EMESSE") */
  label = input.required<string>();

  /** Testo trend (es. "+12%", "-3%") — opzionale */
  trend = input<string | null>(null);

  /** Direzione trend per lo stile: up = verde, down = rosso */
  trendDirection = input<KpiTrendDirection>('up');

  /** Variante cromatica: green | orange | red */
  variant = input<KpiCardVariant>('green');

  /** Icona: document | check | wait | warning (usa Material Icons) */
  icon = input<KpiIconType>('document');

  /** Progress bar: valore numerico dal trend (es. "+8%" → 8). Se assente trend, 0. */
  protected get progress(): number {
    const t = this.trend();
    if (t) {
      const match = t.replace(/\s/g, '').match(/[+-]?(\d+)\s*%?/);
      const val = match ? Math.abs(parseInt(match[1], 10)) : null;
      if (val != null) return Math.min(100, Math.max(0, val));
    }
    return 0;
  }

  protected getMaterialIcon(iconType: KpiIconType): string {
    return MATERIAL_ICON_MAP[iconType];
  }
}

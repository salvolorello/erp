import { Component, computed, input } from '@angular/core';

const KNOWN_STATUSES = new Set(['paid', 'pending', 'overdue', 'draft']);

/**
 * Badge stato fattura / record (pill + dot) — Design System
 * Riutilizzabile in tabella, header dettaglio, ecc.
 */
@Component({
  selector: 'app-status-badge',
  standalone: true,
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss',
})
export class StatusBadgeComponent {
  /** Chiave stato grezza (es. paid, pending) — determina variante cromatica */
  status = input.required<string>();

  /** Testo mostrato (es. "Pagata" da mappa label) */
  label = input.required<string>();

  /** Suffisso classe BEM sicuro se arrivano stati non previsti */
  protected readonly variant = computed(() => {
    const s = this.status();
    return KNOWN_STATUSES.has(s) ? s : 'unknown';
  });
}

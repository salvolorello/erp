import { Component, input } from '@angular/core';
import type { Fattura } from '../../../models/fattura/fattura.model';
import { StatusBadgeComponent } from '../../status-badge';

/**
 * ExoERP Detail Panel Header — Spec 5.1
 * Gradiente scuro + ellissi decorative, N° fattura, cliente, meta, totale
 * Responsive: flex + flex-wrap + gap (no breakpoint JS)
 */
@Component({
  selector: 'app-detail-panel-header',
  standalone: true,
  imports: [StatusBadgeComponent],
  templateUrl: './detail-panel-header.component.html',
  styleUrl: './detail-panel-header.component.scss',
})
export class DetailPanelHeaderComponent {
  /** Fattura da visualizzare */
  fattura = input.required<Fattura>();

  /** Mappa label stato (paid -> 'Pagata') */
  statusLabels = input<Record<string, string>>({});

  /** Formattatore euro */
  formatEuro = input<(v: number) => string>((v) => v.toFixed(2));
}

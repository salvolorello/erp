import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

/**
 * ExoERP Detail Panel Footer — Spec 5.3
 * Note piè, imponibile, IVA, TOTALE
 */
@Component({
  selector: 'app-detail-panel-footer',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './detail-panel-footer.component.html',
  styleUrl: './detail-panel-footer.component.scss',
})
export class DetailPanelFooterComponent {
  /** Testo nota (es. condizioni di pagamento) */
  note = input<string>('');

  /** Imponibile */
  imponibile = input.required<number>();

  /** IVA */
  iva = input.required<number>();

  /** Totale */
  totale = input.required<number>();

  /** Formattatore euro */
  formatEuro = input<(v: number) => string>((v) => v.toFixed(2));
}

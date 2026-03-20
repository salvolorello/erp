import { Component, computed, input } from '@angular/core';
import type { RigaFattura } from '../../../models/fattura/fattura.model';
import type { ExoTableColumn } from '../../table/table.model';
import { ExoTableComponent } from '../../table/exo-table.component';

/**
 * ExoERP Detail Table — Spec 5.2
 * Tabella righe di dettaglio fattura, usa exo-table con variant detail
 */
@Component({
  selector: 'app-detail-table',
  standalone: true,
  imports: [ExoTableComponent],
  templateUrl: './detail-table.component.html',
  styleUrl: './detail-table.component.scss',
})
export class DetailTableComponent {
  /** Righe di dettaglio */
  righe = input.required<RigaFattura[]>();

  /** Formattatore euro */
  formatEuro = input<(v: number) => string>((v) => v.toFixed(2));

  protected readonly columns = computed<ExoTableColumn<RigaFattura>[]>(() => {
    const fmt = this.formatEuro();
    return [
      { key: 'codice', label: 'Codice', type: 'codice', valueKey: 'codice' },
      { key: 'descrizione', label: 'Descrizione', type: 'descrizione', valueKey: 'descrizione', subKey: 'unitaMisura' },
      { key: 'quantita', label: 'Quantità', type: 'quantita', valueKey: 'quantita', align: 'right' },
      { key: 'prezzoUnitario', label: 'Prezzo Unit.', type: 'prezzo', valueKey: 'prezzoUnitario', formatter: (v) => fmt(Number(v)), align: 'right' },
      { key: 'ivaPercentuale', label: 'IVA', type: 'quantita', valueKey: 'ivaPercentuale', formatter: (v) => `${v}%`, align: 'right' },
      { key: 'totaleRiga', label: 'Totale', type: 'totaleRiga', valueKey: 'totaleRiga', formatter: (v) => fmt(Number(v)), align: 'right' },
    ];
  });
}

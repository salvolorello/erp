import { Component, input, ViewChild, ElementRef } from '@angular/core';
import type { Fattura } from '../../models/fattura/fattura.model';
import { DetailPanelHeaderComponent } from './detail-panel-header/detail-panel-header.component';
import { DetailPanelFooterComponent } from './detail-panel-footer/detail-panel-footer.component';
import { DetailTableComponent } from './detail-table/detail-table.component';

/**
 * ExoERP Detail Panel — Panel di dettaglio fattura
 * Header (gradiente + ellissi), tabella righe, footer
 */
@Component({
  selector: 'app-detail-panel',
  standalone: true,
  imports: [DetailPanelHeaderComponent, DetailPanelFooterComponent, DetailTableComponent],
  templateUrl: './detail-panel.component.html',
  styleUrl: './detail-panel.component.scss',
})
export class DetailPanelComponent {
  /** Fattura da visualizzare */
  fattura = input.required<Fattura>();

  /** Mappa label stato */
  statusLabels = input<Record<string, string>>({});

  /** Formattatore euro */
  formatEuro = input<(v: number) => string>((v) => v.toFixed(2));

  /** Nota footer (condizioni pagamento) */
  note = input<string>("Pagamento entro 30 giorni dalla data di emissione. Ritenuta d'acconto applicabile secondo normativa vigente.");

  @ViewChild('panelRef') panelRef?: ElementRef<HTMLElement>;
}

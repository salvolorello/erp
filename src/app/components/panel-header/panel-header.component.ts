import { Component, input } from '@angular/core';

/**
 * ExoERP Panel Header — header responsive per panel/tabelle
 * Titolo, sottotitolo, chip, slot per azioni (search, pulsanti)
 * Layout: flex + flex-wrap + flex-basis (nessun BreakpointObserver)
 */
@Component({
  selector: 'app-panel-header',
  standalone: true,
  templateUrl: './panel-header.component.html',
  styleUrl: './panel-header.component.scss',
})
export class ExoPanelHeaderComponent {
  /** Titolo principale */
  title = input.required<string>();

  /** Sottotitolo (opzionale) */
  subtitle = input<string>('');

  /** Testo chip badge (opzionale, es. "42 TOTALI") */
  chip = input<string>('');
}

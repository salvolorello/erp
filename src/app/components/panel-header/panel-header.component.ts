import { Component, input, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs';

/**
 * ExoERP Panel Header — header responsive per panel/tabelle
 * Titolo, sottotitolo, chip, slot per azioni (search, pulsanti)
 * BreakpointObserver per layout verticale su handset
 */
@Component({
  selector: 'app-panel-header',
  standalone: true,
  templateUrl: './panel-header.component.html',
  styleUrl: './panel-header.component.scss',
})
export class ExoPanelHeaderComponent {
  private readonly breakpointObserver = inject(BreakpointObserver);

  /** Titolo principale */
  title = input.required<string>();

  /** Sottotitolo (opzionale) */
  subtitle = input<string>('');

  /** Testo chip badge (opzionale, es. "42 TOTALI") */
  chip = input<string>('');

  /** Handset: layout verticale, azioni full-width */
  protected readonly isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(
      map((state) => state.matches)
    ),
    { initialValue: false }
  );
}

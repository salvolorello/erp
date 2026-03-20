import { Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

/**
 * ExoERP Search Box — Design System 3.4
 * Material base (MatIcon) + token ExoERP
 * Height 36px, padding 12px, border-radius 8px, Inter 400 13px
 * Resting: --surface, --border-2 | Focus: --card, --accent, focus ring
 */
@Component({
  selector: 'app-search-box',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './search-box.component.html',
  styleUrl: './search-box.component.scss',
})
export class SearchBoxComponent {
  /** Placeholder */
  placeholder = input<string>('Cerca...');

  /** Valore corrente */
  value = input<string>('');

  /** Emesso al cambio valore */
  valueChange = output<string>();

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.valueChange.emit(value);
  }
}

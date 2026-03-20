import { Component, input, output } from '@angular/core';
import type { ExoTableColumn } from '../table.model';
import { StatusBadgeComponent } from '../../status-badge';

/**
 * ExoERP Table Row — Design System 4
 * Rende le celle in base alle colonne, gestisce hover/selected/click
 */
@Component({
  selector: 'tr[app-table-row]',
  standalone: true,
  imports: [StatusBadgeComponent],
  host: {
    'class': 'exo-table-row',
    '[class.exo-table-row--selected]': 'selected()',
    '(click)': 'onRowClick()',
  },
  templateUrl: './exo-table-row.component.html',
  styleUrl: './exo-table-row.component.scss',
})
export class ExoTableRowComponent<T = unknown> {
  /** Dati riga */
  data = input.required<T>();

  /** Colonne (stesso array di app-table) */
  columns = input.required<ExoTableColumn<T>[]>();

  /** Righe selezionata */
  selected = input<boolean>(false);

  /** Mappa label stato (es. paid -> 'Pagata') */
  statusLabels = input<Record<string, string>>({});

  rowClick = output<T>();

  protected getValue(key?: string | number | symbol): unknown {
    if (key == null) return null;
    const row = this.data() as Record<string, unknown>;
    return row[String(key)] ?? null;
  }

  protected getStatusLabel(col: ExoTableColumn<T>): string {
    const key = col.valueKey as string;
    const val = this.getValue(key);
    const labels = this.statusLabels();
    const label = val != null ? labels[String(val)] : undefined;
    return label ?? String(val ?? '');
  }

  protected statusKey(col: ExoTableColumn<T>): string {
    const v = this.getValue(col.valueKey);
    return v != null ? String(v) : '';
  }

  protected formatValue(col: ExoTableColumn<T>): string {
    const value = this.getValue(col.valueKey);
    if (col.formatter != null) {
      return col.formatter(value, this.data());
    }
    return String(value ?? '');
  }

  protected onRowClick(): void {
    this.rowClick.emit(this.data());
  }
}

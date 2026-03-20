import { Component, computed, input, output } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ExoButtonComponent } from '../button';
import { StatusBadgeComponent } from '../status-badge';
import type { ExoTableColumn, ExoTableRowAction } from './table.model';

/**
 * ExoERP Table — Design System 4
 * Angular Material mat-table + token ExoERP
 * Colonna azioni: input rowActions (ExoTableRowAction[])
 */
@Component({
  selector: 'app-table',
  standalone: true,
  imports: [MatTableModule, MatIconModule, MatTooltipModule, ExoButtonComponent, StatusBadgeComponent],
  host: {
    'class': 'exo-table-wrapper',
  },
  templateUrl: './exo-table.component.html',
  styleUrl: './exo-table.component.scss',
})
export class ExoTableComponent<T = unknown> {
  /** Dati tabella */
  data = input.required<T[]>();

  /** Colonne da mostrare */
  columns = input.required<ExoTableColumn<T>[]>();

  /** Stato loading */
  loading = input<boolean>(false);

  /** ID riga selezionata (per highlight) */
  selectedId = input<string | null>(null);

  /** Mappa label stato (es. paid -> 'Pagata') */
  statusLabels = input<Record<string, string>>({});

  /** Variante: list (default) | detail (righe dettaglio fattura) */
  variant = input<'list' | 'detail'>('list');

  /** Azioni colonna `type: 'actions'` (icone Material via `icon`) */
  rowActions = input<ExoTableRowAction<T>[]>([]);

  rowClick = output<T>();

  /** Colonne da mostrare (keys per mat-table) */
  protected readonly displayedColumns = computed(() =>
    this.columns().map((c) => c.key)
  );

  /** DataSource per mat-table */
  protected readonly dataSource = computed(() => {
    const d = this.loading() ? [] : this.data();
    return new MatTableDataSource<T>(d);
  });

  protected getValue(row: T, key?: string | number | symbol): unknown {
    if (key == null) return null;
    const r = row as Record<string, unknown>;
    return r[String(key)] ?? null;
  }

  protected getStatusLabel(row: T, col: ExoTableColumn<T>): string {
    const val = this.getValue(row, col.valueKey);
    const labels = this.statusLabels();
    const label = val != null ? labels[String(val)] : undefined;
    return label ?? String(val ?? '');
  }

  /** Chiave stato per `app-status-badge` */
  protected statusKey(row: T, col: ExoTableColumn<T>): string {
    const v = this.getValue(row, col.valueKey);
    return v != null ? String(v) : '';
  }

  protected formatValue(row: T, col: ExoTableColumn<T>): string {
    const value = this.getValue(row, col.valueKey);
    if (col.formatter != null) {
      return col.formatter(value, row);
    }
    return String(value ?? '');
  }

  protected isSelected(row: T): boolean {
    const id = (row as Record<string, unknown>)['id'] as string | undefined;
    return id != null && id === this.selectedId();
  }

  protected onRowClick(row: T): void {
    this.rowClick.emit(row);
  }

  protected onRowActionClick(event: Event, row: T, action: ExoTableRowAction<T>): void {
    event.stopPropagation();
    action.action(row);
  }
}

import {
  Component,
  computed,
  ContentChild,
  input,
  output,
  TemplateRef,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import type { ExoTableColumn } from './table.model';

/**
 * ExoERP Table — Design System 4
 * Angular Material mat-table + token ExoERP
 * Usa dataSource, colonne dinamiche, slot per azioni
 */
@Component({
  selector: 'app-table',
  standalone: true,
  imports: [MatTableModule, NgTemplateOutlet],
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

  /** Template per colonna azioni: <ng-template #actions let-row> */
  @ContentChild('actions') actionsTemplate?: TemplateRef<{ $implicit: T }>;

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
}

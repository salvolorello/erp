import {
  AfterViewChecked,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  ViewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith } from 'rxjs';
import { ExoButtonComponent } from '../../components/button';
import { SearchBoxComponent } from '../../components/search-box';
import { KpiCardComponent } from '../../components/kpi-card';
import { ExoTableComponent, type ExoTableColumn, type ExoTableRowAction } from '../../components/table';
import { ExoPanelHeaderComponent } from '../../components/panel-header';
import { DetailPanelComponent } from '../../components/detail-panel';
import { FattureApiService } from '../../services/api/fatture-api.service';
import { KpiApiService } from '../../services/api/kpi-api.service';
import type { Fattura } from '../../models/fattura/fattura.model';
import type { Kpi } from '../../models/kpi/kpi.model';

type FattureState = { data: Fattura[]; loading: boolean };

@Component({
  selector: 'app-fatture',
  standalone: true,
  imports: [ExoButtonComponent, KpiCardComponent, SearchBoxComponent, ExoTableComponent, ExoPanelHeaderComponent, DetailPanelComponent],
  templateUrl: './fatture.component.html',
  styleUrl: './fatture.component.scss',
})
export class FattureComponent implements AfterViewChecked {
  private readonly fattureApi = inject(FattureApiService);
  private readonly kpiApi = inject(KpiApiService);

  /** KPI cards da API */
  protected readonly kpiList = toSignal(
    this.kpiApi.getKpi().pipe(
      map((res) => res.data),
      catchError(() => of<Kpi[]>([])),
      startWith<Kpi[] | null>(null)
    ),
    { initialValue: null as Kpi[] | null }
  );

  @ViewChild('detailPanel', { read: ElementRef }) detailPanelRef?: ElementRef<HTMLElement>;
  private shouldScrollToDetail = false;

  protected readonly fattureState = toSignal(
    this.fattureApi.getFatture().pipe(
      map((res) => ({ data: res.data, loading: false })),
      catchError(() => of<FattureState>({ data: [], loading: false })),
      startWith<FattureState>({ data: [], loading: true })
    ),
    { initialValue: { data: [] as Fattura[], loading: true } as FattureState }
  );

  protected readonly fatture = computed(() => this.fattureState()?.data ?? []);
  protected readonly loading = computed(() => this.fattureState()?.loading ?? true);
  protected readonly searchQuery = signal('');
  protected readonly selectedFattura = signal<Fattura | null>(null);

  /** Array di 1 elemento per @for con track: ricrea detail-panel al cambio fattura (ri-anima) */
  protected readonly selectedFatturaList = computed(() => {
    const f = this.selectedFattura();
    return f ? [f] : [];
  });

  protected readonly filteredFatture = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const list = this.fatture();
    const labels = this.statusLabels;
    if (!query) return list;
    return list.filter((f) => {
      const statusLabel = (labels[f.status] ?? f.status).toLowerCase();
      const searchable =
        [
          f.numero,
          f.cliente,
          f.partitaIva,
          f.dataEmissione,
          f.dataScadenza,
          String(f.imponibile),
          String(f.iva),
          String(f.totale),
          this.formatEuro(f.imponibile),
          this.formatEuro(f.iva),
          this.formatEuro(f.totale),
          statusLabel,
        ]
          .join(' ')
          .toLowerCase();
      return searchable.includes(query);
    });
  });

  protected readonly fattureColumns: ExoTableColumn<Fattura>[] = [
    { key: 'numero', label: 'N° Fattura', type: 'numero', valueKey: 'numero' },
    { key: 'cliente', label: 'Cliente', type: 'cliente', valueKey: 'cliente', subKey: 'partitaIva' },
    { key: 'dataEmissione', label: 'Data Emissione', type: 'date', valueKey: 'dataEmissione' },
    { key: 'dataScadenza', label: 'Scadenza', type: 'date', valueKey: 'dataScadenza' },
    { key: 'imponibile', label: 'Imponibile', type: 'amount', valueKey: 'imponibile', formatter: (v) => this.formatEuro(Number(v)) },
    { key: 'iva', label: 'IVA', type: 'iva', valueKey: 'iva', formatter: (v) => this.formatEuro(Number(v)) },
    { key: 'totale', label: 'Totale', type: 'amount', valueKey: 'totale', formatter: (v) => this.formatEuro(Number(v)) },
    { key: 'status', label: 'Stato', type: 'status', valueKey: 'status' },
    { key: 'actions', label: '', type: 'actions', isActions: true },
  ];

  protected readonly statusLabels: Record<string, string> = {
    paid: 'Pagata',
    pending: 'In Attesa',
    overdue: 'Scaduta',
    draft: 'Bozza',
  };

  /** Azioni riga elenco fatture (Material Icons: nomi ligatura font) */
  protected readonly fattureRowActions: ExoTableRowAction<Fattura>[] = [
    {
      id: 'view',
      label: 'Visualizza',
      tooltip: 'Apri dettaglio fattura',
      icon: 'visibility',
      action: (f) => this.selectFattura(f),
    },
    {
      id: 'print',
      label: 'Stampa',
      tooltip: 'Stampa fattura',
      icon: 'print',
      action: (f) => this.onPrintFattura(f),
    },
    {
      id: 'more',
      label: 'Altre azioni',
      tooltip: 'Menu azioni',
      icon: 'more_vert',
      action: (f) => this.onMoreRowActions(f),
    },
  ];

  selectFattura(fattura: Fattura): void {
    this.selectedFattura.set(fattura);
    this.shouldScrollToDetail = true;
  }

  protected onPrintFattura(_fattura: Fattura): void {
    // TODO: integrazione stampa / PDF
  }

  protected onMoreRowActions(_fattura: Fattura): void {
    // TODO: menu contestuale
  }

  ngAfterViewChecked(): void {
    if (this.shouldScrollToDetail && this.detailPanelRef?.nativeElement) {
      this.detailPanelRef.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
      this.shouldScrollToDetail = false;
    }
  }

  formatEuro(value: number): string {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
    }).format(value);
  }

  /** Valore formattato per la KPI card (numero o valuta) */
  formatKpiValue(kpi: Kpi): string | number {
    if (kpi.formatAsCurrency && typeof kpi.value === 'number') {
      return this.formatEuro(kpi.value);
    }
    return kpi.value;
  }
}

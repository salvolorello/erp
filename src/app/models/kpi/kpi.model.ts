import type { KpiCardVariant, KpiIconType, KpiTrendDirection } from '../../components/kpi-card/kpi-card.component';

/**
 * Oggetto KPI restituito dall'API per popolare le card
 */
export interface Kpi {
  /** Label della metrica (es. "FATTURE EMESSE") */
  label: string;
  /** Valore da mostrare: numero o stringa già formattata */
  value: number | string;
  /** Se true, formatta value come valuta (€) */
  formatAsCurrency?: boolean;
  /** Icona: document | check | wait | warning */
  icon: KpiIconType;
  /** Testo trend (es. "+12%", "-3%") */
  trend?: string | null;
  /** Direzione trend: up = verde, down = rosso */
  trendDirection?: KpiTrendDirection;
  /** Variante cromatica: green | orange | red */
  variant: KpiCardVariant;
}

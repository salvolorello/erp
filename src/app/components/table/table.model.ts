/**
 * Tipo di colonna per lo stile della cella (Design System 4)
 */
export type ExoTableColumnType =
  | 'numero'      // N° Fattura: JetBrains Mono 600 12.5px, --accent
  | 'cliente'    // Nome + P.IVA sotto: Inter 600 13.5px + JetBrains 10.5px muted
  | 'date'       // Inter 400 13.5px, --ink-3
  | 'amount'     // Importi: JetBrains Mono 700 13.5px, --ink
  | 'iva'        // IVA: JetBrains Mono 500 13.5px, --muted
  | 'status'     // Badge stato
  | 'actions';   // Slot azioni (ng-content)

export interface ExoTableColumn<T = unknown> {
  /** Chiave univoca colonna */
  key: string;
  /** Label intestazione */
  label: string;
  /** Tipo per stile cella */
  type: ExoTableColumnType;
  /** Key per valore (es. 'numero', 'cliente') — per cliente usa anche subKey per P.IVA */
  valueKey?: keyof T | string;
  /** Sub-key (es. partitaIva sotto cliente) */
  subKey?: keyof T | string;
  /** Formattatore custom (es. formatEuro) */
  formatter?: (value: unknown, row: T) => string;
  /** Colonna azioni: width 1% */
  isActions?: boolean;
}

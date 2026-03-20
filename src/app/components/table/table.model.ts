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
  | 'actions'    // Azioni riga: input rowActions + ExoTableRowAction
  // Detail table (5.2)
  | 'codice'     // Codice articolo: JetBrains Mono 400 11px, bg --surface
  | 'descrizione' // Descrizione + UM: Inter 500 13px + Inter 400 11px --muted
  | 'quantita'   // JetBrains Mono, text-align right
  | 'prezzo'     // JetBrains Mono, text-align right
  | 'totaleRiga'; // JetBrains Mono 700, --accent, text-align right

/** Allineamento header e contenuto colonna */
export type ExoTableColumnAlign = 'left' | 'right' | 'center';

export interface ExoTableColumn<T = unknown> {
  /** Chiave univoca colonna */
  key: string;
  /** Label intestazione */
  label: string;
  /** Tipo per stile cella */
  type: ExoTableColumnType;
  /** Allineamento header e contenuto (default: left) */
  align?: ExoTableColumnAlign;
  /** Key per valore (es. 'numero', 'cliente') — per cliente usa anche subKey per P.IVA */
  valueKey?: keyof T | string;
  /** Sub-key (es. partitaIva sotto cliente) */
  subKey?: keyof T | string;
  /** Formattatore custom (es. formatEuro) */
  formatter?: (value: unknown, row: T) => string;
  /** Colonna azioni: width 1% */
  isActions?: boolean;
}

/**
 * Azione su una riga tabella (Design System 4 — row actions).
 * `icon`: nome ligatura Material Icons (font), es. visibility, print, more_vert
 */
export interface ExoTableRowAction<T = unknown> {
  id: string;
  label: string;
  tooltip?: string;
  icon: string;
  action: (row: T) => void;
}

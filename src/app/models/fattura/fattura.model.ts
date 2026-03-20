export type FatturaStatus = 'paid' | 'pending' | 'overdue' | 'draft';

export interface RigaFattura {
  codice: string;
  descrizione: string;
  unitaMisura: string;
  quantita: number;
  prezzoUnitario: number;
  ivaPercentuale: number;
  totaleRiga: number;
}

export interface Fattura {
  id: string;
  numero: string;
  cliente: string;
  partitaIva: string;
  dataEmissione: string;
  dataScadenza: string;
  imponibile: number;
  iva: number;
  totale: number;
  status: FatturaStatus;
  righe: RigaFattura[];
  /** Nota piè (condizioni pagamento) — da API */
  note?: string;
}

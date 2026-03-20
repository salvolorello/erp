/**
 * Interfaccia generica per le risposte API
 */
export interface ServerResponse<T> {
  status: number;
  data: T;
}

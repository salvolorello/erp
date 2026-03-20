import { Component, input } from '@angular/core';

/**
 * ExoERP Notif Dot — Design System 2.3
 * 15×15px, background #F72585, border 2px white, absolute top-right
 * Varianti: dot (solo punto), badge (numero max 2 cifre)
 */
@Component({
  selector: 'app-exo-notif-dot',
  standalone: true,
  templateUrl: './exo-notif-dot.component.html',
  styleUrl: './exo-notif-dot.component.scss',
})
export class ExoNotifDotComponent {
  /** Valore numerico (opzionale, max 2 cifre). Se assente mostra solo il dot */
  value = input<string | number | undefined>(undefined);
}

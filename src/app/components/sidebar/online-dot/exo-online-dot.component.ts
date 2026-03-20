import { Component, input } from '@angular/core';

export type ExoOnlineDotState = 'online' | 'away' | 'offline';

/**
 * ExoERP Online Dot — Design System 2.2
 * 9px, position absolute, border 2px solid --ink
 * Stati: Online (green), Away, Offline
 */
@Component({
  selector: 'app-exo-online-dot',
  standalone: true,
  templateUrl: './exo-online-dot.component.html',
  styleUrl: './exo-online-dot.component.scss',
})
export class ExoOnlineDotComponent {
  /** Stato: online | away | offline */
  state = input<ExoOnlineDotState>('offline');
}

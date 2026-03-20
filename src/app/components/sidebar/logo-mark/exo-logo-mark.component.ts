import { Component, input } from '@angular/core';

/**
 * ExoERP Logo Mark — Design System 2.2
 * 36×36px, border-radius 10px, gradient accent
 * Stati: Static
 */
@Component({
  selector: 'app-exo-logo-mark',
  standalone: true,
  templateUrl: './exo-logo-mark.component.html',
  styleUrl: './exo-logo-mark.component.scss',
})
export class ExoLogoMarkComponent {
  /** Testo da mostrare (es. "EX") */
  text = input<string>('EX');
}

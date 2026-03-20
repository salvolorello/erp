import { Component, input } from '@angular/core';
import type { User } from '../../../models/user/user.model';

/**
 * ExoERP User Row — Design System 2.2
 * Avatar 32px, user info, overflow icon
 * Stati: Default, Hover
 */
@Component({
  selector: 'app-exo-user-row',
  standalone: true,
  templateUrl: './exo-user-row.component.html',
  styleUrl: './exo-user-row.component.scss',
})
export class ExoUserRowComponent {
  /** Utente da mostrare */
  user = input.required<User>();

  /** Iniziali avatar (es. "MR") */
  avatarInitials = input.required<string>();
}

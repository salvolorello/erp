import { Component, input } from '@angular/core';
import type { User } from '../../../models/user/user.model';

/**
 * ExoERP User Chip — Design System 2.3
 * Avatar + name/role + chevron, border-radius 40px
 * Stati: Default, Hover
 */
@Component({
  selector: 'app-exo-user-chip',
  standalone: true,
  templateUrl: './exo-user-chip.component.html',
  styleUrl: './exo-user-chip.component.scss',
})
export class ExoUserChipComponent {
  /** Utente da mostrare */
  user = input.required<User>();

  /** Iniziali avatar (es. "MR") */
  avatarInitials = input.required<string>();
}

export interface NavItem {
  label: string;
  route: string;
  icon?: string;
  badge?: number | string;
  badgeVariant?: 'default' | 'warn';
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

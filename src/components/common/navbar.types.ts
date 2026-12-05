export interface NavigationItem {
  label: string;
  to: string;
}

export interface NavbarProps {
  links: readonly NavigationItem[];
  account?: NavigationItem;
  register?: NavigationItem;
  /** Optional cart shortcut with a badge count, as in the Figma bar. */
  cart?: NavigationItem & { count?: number };
}

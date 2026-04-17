/**
 * Simple className merger utility (no clsx/tailwind-merge dep needed for this project)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

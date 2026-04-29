import * as LucideIcons from "lucide-react";

/**
 * Resolve a Lucide icon component by exported name.
 * @param {string} name
 * @returns {import("react").ForwardRefExoticComponent<import("lucide-react").LucideProps>}
 */
export function getLucideIcon(name) {
  const Icon = LucideIcons[name];
  if (!Icon) {
    return LucideIcons.Circle;
  }
  return Icon;
}

export type ClassValue = string | false | null | undefined;

/** Join conditional class names. Last-write-wins merging is not needed here —
 *  primitives expose a `className` slot that is always appended last. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}

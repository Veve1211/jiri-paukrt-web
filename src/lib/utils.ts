import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "Brno, Czech Republic" under region "Czech Republic" → "Brno", so a label never names the country twice. */
export function placeWithinRegion(location: string, region: string) {
  const suffix = `, ${region}`;
  return location.endsWith(suffix) ? location.slice(0, -suffix.length) : location;
}

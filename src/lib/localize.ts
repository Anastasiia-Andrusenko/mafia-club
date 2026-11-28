import { getPriceValues } from "@/constants/pricing";
import { Translation } from "@/types/translation";

// Replaces known "{name}" placeholders in every string of a dictionary. Others
// ("{from}", "{to}") are left for the component that renders them.
const fill = <T>(node: T, values: Record<string, string>): T => {
  if (typeof node === "string") {
    return node.replace(
      /\{(\w+)\}/g,
      (placeholder, name: string) => values[name] ?? placeholder,
    ) as T;
  }
  if (node && typeof node === "object") {
    return Object.fromEntries(
      Object.entries(node).map(([key, value]) => [key, fill(value, values)]),
    ) as T;
  }
  return node;
};

/** A locale file as the site shows it, in or out of the holiday season. */
export const localize = (
  source: Translation,
  holiday: boolean,
): Translation => {
  const t = fill(source, getPriceValues(holiday));
  // In season VIP guests have their own surcharge, so the FAQ names both.
  if (holiday) t.info.playerText = t.info.playerTextHoliday;
  return t;
};

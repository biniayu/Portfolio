const ONES = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
const TENS = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፸", "፹", "፺"];

function twoDigitsToGeez(n: number): string {
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return `${TENS[tens] ?? ""}${ONES[ones] ?? ""}`;
}

/**
 * Converts a positive integer into standard Ge'ez (Ethiopic) numerals.
 * Examples: 1 -> ፩, 12 -> ፲፪, 2018 -> ፳፻፲፰, 2019 -> ፳፻፲፱.
 */
export function toGeezNumber(value: number): string {
  if (!Number.isInteger(value) || value <= 0) {
    return String(value);
  }

  // Break number into base-100 pairs from least significant to most significant
  const groups: number[] = [];
  let remaining = value;
  while (remaining > 0) {
    groups.push(remaining % 100);
    remaining = Math.floor(remaining / 100);
  }

  let result = "";
  for (let i = groups.length - 1; i >= 0; i--) {
    const group = groups[i];
    if (group === 0) {
      if (i > 0 && i % 2 === 0 && result.length > 0) {
        result += "፼";
      }
      continue;
    }

    const omitLeadingOne = group === 1 && i > 0;
    const prefix = omitLeadingOne ? "" : twoDigitsToGeez(group);

    if (i === 0) {
      result += prefix;
    } else if (i % 2 === 1) {
      result += `${prefix}፻`;
    } else {
      result += `${prefix}፼`;
    }
  }

  return result;
}

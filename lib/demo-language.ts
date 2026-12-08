const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

/** Renders Latin digits as Arabic-Indic digits: 12 → ١٢ */
export function toArabicDigits(value: string | number) {
  return String(value).replace(/[0-9]/g, (digit) => arabicDigits[Number(digit)] ?? digit);
}

function padNumber(value: number) {
  return String(value).padStart(2, "0");
}

/** Number formatter for the countdown. Arabic gets Arabic-Indic digits. */
export function numberFormatter(isArabic: boolean) {
  return (value: number) =>
    isArabic ? toArabicDigits(padNumber(value)) : padNumber(value);
}

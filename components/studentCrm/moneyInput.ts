// CRM amounts are entered with Turkish thousands separators and a decimal comma.
export const formatMoneyInput = (input: string) => {
  const normalized = input.includes(',') ? input : input.replace(/\.(?=\d{0,2}$)/, ',');
  const [integer = '', ...fractions] = normalized.replace(/[^\d,]/g, '').split(',');
  const digits = (integer.replace(/^0+(?=\d)/, '') || (normalized.includes(',') ? '0' : ''));
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return grouped + (normalized.includes(',') ? `,${fractions.join('').slice(0, 2)}` : '');
};

export const parseMoneyCents = (value: string): number | null => {
  const normalized = value.replace(/\./g, '');
  if (!/^\d{1,10}(?:,\d{0,2})?$/.test(normalized)) return null;
  const [integer, fraction = ''] = normalized.split(',');
  return Number(integer) * 100 + Number(fraction.padEnd(2, '0'));
};

export const formatMoneyCents = (cents: number) =>
  new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(cents / 100);

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function toISODate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function formatAmountInput(value: number): string {
  if (!value && value !== 0) return '';
  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatAmountWhileTyping(text: string): string {
  const cleaned = text.replace(/[^\d,]/g, '');
  const commaIndex = cleaned.indexOf(',');
  const hasDecimal = commaIndex !== -1;

  const intRaw = hasDecimal ? cleaned.slice(0, commaIndex) : cleaned;
  const decRaw = hasDecimal ? cleaned.slice(commaIndex + 1).replace(/,/g, '').slice(0, 2) : '';

  const intDigits = intRaw.replace(/\D/g, '');
  if (!intDigits && !decRaw) return hasDecimal ? '0,' : '';

  const intNum = intDigits ? parseInt(intDigits, 10) : 0;
  const formattedInt = new Intl.NumberFormat('vi-VN', {
    maximumFractionDigits: 0,
  }).format(intNum);

  if (hasDecimal) return `${formattedInt},${decRaw}`;
  return formattedInt;
}

export function parseAmountInput(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return NaN;
  const normalized = trimmed.replace(/\./g, '').replace(',', '.');
  return parseFloat(normalized);
}

/**
 * Converte valor do formulário (Date ou string) para string ISO (YYYY-MM-DD) para envio na API.
 */
export function formatarDataParaApi(value: unknown): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  const d = value as Date;
  return d.toISOString?.()?.split('T')[0] ?? '';
}

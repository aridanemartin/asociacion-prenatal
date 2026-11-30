/** Fecha ISO (2026-05-04) en texto castellano: «4 de mayo de 2026». */
export function formatDate(iso?: string): string {
  if (!iso) return '';
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

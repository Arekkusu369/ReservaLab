export function horario(hora: number) {
  return `${String(hora).padStart(2, '0')}:00 - ${String(hora + 1).padStart(2, '0')}:00`;
}
export function fechaHoy() {
  const partes = new Intl.DateTimeFormat('en', {
    timeZone: 'America/Guayaquil', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(new Date());
  const valor = (tipo: string) => partes.find(p => p.type === tipo)!.value;
  return `${valor('year')}-${valor('month')}-${valor('day')}`;
}

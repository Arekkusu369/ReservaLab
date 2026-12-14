interface Props { vista: 'aulas' | 'reservas'; cambiar: (vista: 'aulas' | 'reservas') => void }
export default function Navegacion({ vista, cambiar }: Props) {
  return <aside className="sidebar">
    <h2>Menú docente</h2>
    <nav aria-label="Secciones">
      <button className={vista === 'aulas' ? 'seleccionado' : ''} onClick={() => cambiar('aulas')} aria-current={vista === 'aulas' ? 'page' : undefined}>Aulas y laboratorios</button>
      <button className={vista === 'reservas' ? 'seleccionado' : ''} onClick={() => cambiar('reservas')} aria-current={vista === 'reservas' ? 'page' : undefined}>Mis reservas</button>
    </nav>
    <p>Hora de Ecuador continental<br />Guayaquil · UTC−5</p>
    <p>La reserva se confirma al instante.</p>
  </aside>;
}

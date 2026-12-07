import type { Docente } from '../types';

interface Props { docente: Docente | null; salir: () => void }
export default function Header({ docente, salir }: Props) {
  return <header className="barra">
    <div className="contenedor contenido-barra">
      <div><h1>ReservaLab</h1><p>Reserva de aulas y laboratorios</p></div>
      {docente && <div className="cuenta"><span>{docente.name}</span><button className="btn btn-claro" onClick={salir}>Cerrar sesión</button></div>}
    </div>
  </header>;
}

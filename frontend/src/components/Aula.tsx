import type { Aula as DatosAula } from '../types';

interface Props { aula: DatosAula; reservar: () => void; ocupado: boolean }
export default function Aula({ aula, reservar, ocupado }: Props) {
  return <li className="registro">
    <div><h3>{aula.name}</h3><p>{aula.kind} · Capacidad: {aula.capacity} personas</p>
      <span className={`estado ${aula.available ? 'libre' : ''}`}>{aula.available ? 'Disponible' : 'No disponible'}</span>
    </div>
    <button className="btn btn-principal" onClick={reservar} disabled={!aula.available || ocupado}>Reservar</button>
  </li>;
}

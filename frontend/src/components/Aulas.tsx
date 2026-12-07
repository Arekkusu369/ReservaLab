import { useState, type FormEvent } from 'react';
import { consultarAulas, reservarAula } from '../api';
import { fechaHoy, horario } from '../horarios';
import type { Aula as DatosAula, Avisar } from '../types';
import Aula from './Aula';

interface Props { avisar: Avisar; mostrarError: (error: unknown) => void }
export default function Aulas({ avisar, mostrarError }: Props) {
  const [fecha, guardarFecha] = useState(fechaHoy);
  const [hora, guardarHora] = useState(8);
  const [aulas, guardarAulas] = useState<DatosAula[]>([]);
  const [consultado, guardarConsultado] = useState(false);
  const [ocupado, guardarOcupado] = useState(false);
  async function consultar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault(); guardarOcupado(true); guardarConsultado(false); avisar('');
    try { guardarAulas((await consultarAulas(fecha, hora)).rooms); guardarConsultado(true); }
    catch (error) { mostrarError(error); }
    finally { guardarOcupado(false); }
  }
  async function reservar(aula: DatosAula) {
    guardarOcupado(true);
    try {
      await reservarAula(aula._id, fecha, hora);
      avisar(`Reserva confirmada: ${aula.name}, ${fecha}, ${horario(hora)}. Puedes verla en Mis reservas.`);
      guardarAulas((await consultarAulas(fecha, hora)).rooms);
    } catch (error) {
      mostrarError(error);
      // Vuelve a consultar por si otro docente obtuvo el bloque mientras se mostraba libre.
      try { guardarAulas((await consultarAulas(fecha, hora)).rooms); }
      catch { guardarConsultado(false); }
    } finally { guardarOcupado(false); }
  }
  return <>
    <h2>Aulas y laboratorios</h2>
    <p>Selecciona una fecha y un bloque de una hora para consultar.</p>
    <form className="filtros" onSubmit={consultar}>
      <div className="campo"><label htmlFor="fecha">Fecha</label><input id="fecha" type="date" min={fechaHoy()} value={fecha} disabled={ocupado} onChange={evento => { guardarFecha(evento.target.value); guardarConsultado(false); }} required /></div>
      <div className="campo"><label htmlFor="hora">Horario</label><select id="hora" value={hora} disabled={ocupado} onChange={evento => { guardarHora(Number(evento.target.value)); guardarConsultado(false); }}>{Array.from({ length: 10 }, (_, i) => i + 8).map(valor => <option key={valor} value={valor}>{horario(valor)}</option>)}</select></div>
      <button className="btn btn-principal" disabled={ocupado}>{ocupado ? 'Procesando…' : 'Consultar disponibilidad'}</button>
    </form>
    {!consultado ? <p className="vacio">Pulsa Consultar disponibilidad para ver los espacios.</p> : <>
      <p className="resumen">{aulas.filter(aula => aula.available).length} espacios disponibles · {fecha} · {horario(hora)}</p>
      {!aulas.length ? <p className="vacio">No hay espacios registrados. Ejecuta npm run seed.</p> : <ul className="listado">{aulas.map(aula => <Aula key={aula._id} aula={aula} ocupado={ocupado} reservar={() => reservar(aula)} />)}</ul>}
      {aulas.length > 0 && aulas.every(aula => !aula.available) && <p>No hay espacios libres en este bloque. Prueba otra fecha u horario.</p>}
    </>}
  </>;
}

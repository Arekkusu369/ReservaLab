import { useEffect, useState } from 'react';
import { cancelarReserva, consultarReservas } from '../api';
import { horario } from '../horarios';
import type { Avisar, Reserva } from '../types';

interface Props { avisar: Avisar; mostrarError: (error: unknown) => void }
export default function MisReservas({ avisar, mostrarError }: Props) {
  const [reservas, guardarReservas] = useState<Reserva[]>([]);
  const [ocupado, guardarOcupado] = useState(true);
  useEffect(() => {
    let activo = true;
    consultarReservas().then(datos => { if (activo) guardarReservas(datos.reservations); })
      .catch(error => { if (activo) mostrarError(error); })
      .finally(() => { if (activo) guardarOcupado(false); });
    return () => { activo = false; };
  }, []);
  async function actualizar() {
    guardarOcupado(true);
    try { guardarReservas((await consultarReservas()).reservations); }
    catch (error) { mostrarError(error); }
    finally { guardarOcupado(false); }
  }
  async function cancelar(reserva: Reserva) {
    if (!window.confirm('¿Quieres cancelar esta reserva? El horario quedará libre.')) return;
    guardarOcupado(true);
    try {
      await cancelarReserva(reserva._id);
      avisar('Reserva cancelada. El horario vuelve a estar disponible.');
      guardarReservas((await consultarReservas()).reservations);
    } catch (error) { mostrarError(error); }
    finally { guardarOcupado(false); }
  }
  return <>
    <div className="titulo-seccion"><h2>Mis reservas</h2><button className="btn btn-borde" onClick={actualizar} disabled={ocupado}>Actualizar</button></div>
    <p>Solo aparecen tus reservas. Las canceladas se conservan como historial.</p>
    <p className="ayuda">La cancelación se permite antes del inicio y está sujeta al plazo configurado.</p>
    {ocupado && <p role="status">Procesando…</p>}
    {!ocupado && !reservas.length && <p className="vacio">Todavía no tienes reservas. Puedes hacer una desde Aulas y laboratorios.</p>}
    <ul className="listado">{reservas.map(reserva => <li className="registro" key={reserva._id}>
      <div><h3>{reserva.room?.name ?? 'Espacio retirado'}</h3><p>{reserva.date} · {horario(reserva.slot)}</p><span className={`estado ${reserva.status === 'active' ? 'libre' : ''}`}>{reserva.status === 'active' ? 'Confirmada' : 'Cancelada'}</span></div>
      {reserva.status === 'active' && new Date(reserva.startsAt).getTime() > Date.now() && <button className="btn btn-rojo" disabled={ocupado} onClick={() => cancelar(reserva)}>Cancelar reserva</button>}
    </li>)}</ul>
  </>;
}

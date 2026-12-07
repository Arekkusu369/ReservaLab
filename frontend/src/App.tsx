import { useEffect, useState } from 'react';
import { ApiError, cerrarSesion, consultarSesion } from './api';
import type { Docente } from './types';
import Header from './components/Header';
import Navegacion from './components/Navegacion';
import InicioSesion from './components/InicioSesion';
import Aulas from './components/Aulas';
import MisReservas from './components/MisReservas';

export default function App() {
  const [docente, guardarDocente] = useState<Docente | null>(null);
  const [vista, guardarVista] = useState<'aulas' | 'reservas'>('aulas');
  const [cargando, guardarCargando] = useState(true);
  const [mensaje, guardarMensaje] = useState({ texto: '', error: false });

  useEffect(() => {
    consultarSesion().then(guardarDocente).catch(error => {
      if (!(error instanceof ApiError && error.status === 401))
        guardarMensaje({ texto: error.message, error: true });
    }).finally(() => guardarCargando(false));
  }, []);

  function avisar(texto: string, error = false) { guardarMensaje({ texto, error }); }
  function mostrarError(error: unknown) {
    if (error instanceof ApiError && error.status === 401) guardarDocente(null);
    avisar(error instanceof Error ? error.message : 'Ocurrió un error', true);
  }
  async function salir() {
    try { await cerrarSesion(); guardarDocente(null); guardarVista('aulas'); avisar('Sesión cerrada.'); }
    catch (error) { mostrarError(error); }
  }
  return <>
    <Header docente={docente} salir={salir} />
    <div className="contenedor">
      {mensaje.texto && <p role="status" className={`mensaje ${mensaje.error ? 'error' : 'exito'}`}>{mensaje.texto}</p>}
      {cargando ? <p className="caja">Comprobando sesión…</p> : !docente ?
        <InicioSesion alEntrar={datos => { guardarDocente(datos); avisar('Bienvenido. Ya puedes consultar espacios.'); }} mostrarError={mostrarError} /> :
        <div className="contenido-principal">
          <Navegacion vista={vista} cambiar={valor => { guardarVista(valor); avisar(''); }} />
          <main className="caja contenido">
            {vista === 'aulas' ? <Aulas avisar={avisar} mostrarError={mostrarError} /> :
              <MisReservas avisar={avisar} mostrarError={mostrarError} />}
          </main>
        </div>}
    </div>
    <footer>ReservaLab · Grupo 5 · Proyecto universitario</footer>
  </>;
}

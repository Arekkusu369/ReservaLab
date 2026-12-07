import { useState, type FormEvent } from 'react';
import { iniciarSesion } from '../api';
import type { Docente } from '../types';

interface Props { alEntrar: (docente: Docente) => void; mostrarError: (error: unknown) => void }
export default function InicioSesion({ alEntrar, mostrarError }: Props) {
  const [email, guardarEmail] = useState('');
  const [password, guardarPassword] = useState('');
  const [enviando, guardarEnviando] = useState(false);
  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault(); guardarEnviando(true);
    try { alEntrar(await iniciarSesion(email, password)); }
    catch (error) { mostrarError(error); }
    finally { guardarEnviando(false); }
  }
  return <main className="caja login">
    <h2>Iniciar sesión</h2>
    <p>Ingresa con tu cuenta de docente autorizado.</p>
    <form onSubmit={enviar}>
      <div className="campo"><label htmlFor="email">Correo electrónico</label><input id="email" type="email" value={email} onChange={evento => guardarEmail(evento.target.value)} autoComplete="username" required maxLength={254} /></div>
      <div className="campo"><label htmlFor="password">Contraseña</label><input id="password" type="password" value={password} onChange={evento => guardarPassword(evento.target.value)} autoComplete="current-password" required maxLength={128} /></div>
      <button className="btn btn-principal ancho" disabled={enviando}>{enviando ? 'Ingresando…' : 'Entrar'}</button>
    </form>
    <p className="ayuda">Usa las cuentas ficticias preparadas con el script seed. Esta versión no tiene registro público.</p>
  </main>;
}

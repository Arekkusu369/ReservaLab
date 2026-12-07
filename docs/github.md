# Compartir el incremento en el repositorio del equipo

Adaptación de la guía del starter del profesor. El repositorio ReservaLab ya existe; no creen otro repositorio ni inicialicen un historial independiente dentro de una copia que ya tenga `.git`.

## Si trabajan desde un clon existente

Revisen primero el estado y el remoto:

```powershell
git status
git remote -v
git branch --show-current
```

El remoto esperado es `https://github.com/Arekkusu369/ReservaLab.git`. Si hay cambios propios, consérvenlos y compárenlos antes de integrar este incremento. La implementación inicial partió del commit `33054b8`. Antes de cada incremento consulten el estado remoto; no fuercen un push ni reemplacen trabajo posterior a ciegas.

Si parten del ZIP, primero clonen el repositorio y después integren los archivos del ZIP comparando diferencias. El ZIP no incluye `.git`, dependencias, cachés, `.env` ni compilados:

```powershell
git clone https://github.com/Arekkusu369/ReservaLab.git
cd ReservaLab
git switch -c entrega/semana-5
```

## Comprobar y guardar

Sigan el README para `.env`, MongoDB y seed; luego:

```powershell
npm ci
npm run typecheck
npm run build
npm run validate:api
npm test
git diff --check
git status
git add .
git diff --cached --stat
git commit -m "feat: simplifica ReservaLab con React y TypeScript"
git push -u origin HEAD
git rev-parse HEAD
```

Revisen antes del commit que no se incluyan secretos ni datos reales. Configuren la identidad Git local si hace falta; no escriban contraseñas o tokens en las URLs. Cada integrante debe aceptar su invitación de acceso al repositorio y clonar el mismo proyecto del equipo. No hay que ejecutar nuevamente `git init` sobre un clon.

## Revisión final en GitHub

- Están `src/`, `frontend/`, `tests/`, `docs/openapi.yaml`, `docs/bitacora.md`, README y lockfile.
- No aparecen `.env`, `node_modules/`, `.cache/` ni `dist/`.
- El docente puede leer el repositorio o la rama de entrega.
- La rama y SHA en Moodle coinciden con el código que se probó.
- Los resultados de prueba del equipo se agregaron a la bitácora con la fecha real.

Usen esta guía al publicar nuevos incrementos. Comprueben el resultado real del push y el SHA remoto antes de entregar una versión.

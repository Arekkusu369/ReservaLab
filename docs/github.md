# Cómo subir los cambios de ReservaLab a GitHub

El [repositorio del Grupo 5](https://github.com/Arekkusu369/ReservaLab) ya existe. Si lo clonaste antes, abre una terminal en esa carpeta y revisa en qué rama estás y qué archivos cambiaste.

```powershell
git status
git remote -v
git branch --show-current
```

La primera copia del proyecto partió del commit `33054b8`. Desde entonces puede haber cambios de otros integrantes. Revisa las diferencias antes de copiar archivos de otra versión.

## Si tienes una copia sin historial de Git

Clona el repositorio en otra carpeta. Desde ahí puedes crear una rama e incorporar los archivos que cambiaste. Este ejemplo usa el nombre de la entrega de la Semana 5.

```powershell
git clone https://github.com/Arekkusu369/ReservaLab.git
Set-Location ReservaLab
git switch -c entrega/semana-5
```

## Antes de publicar

Sigue los pasos del [README](../README.md) para preparar el proyecto. Si cambiaste los imports, actualiza el grafo con `npm run architecture:graph`.

```powershell
npm run typecheck
npm run build
npm run validate:api
npm run architecture:check
npm test
git diff --check
git status
```

Revisa que solo estén los archivos del proyecto. Deja fuera `.env`, contraseñas, datos reales, `node_modules/`, `.cache/` y los compilados de `dist/`.

```powershell
git add .
git diff --cached --stat
```

Si la lista está bien, guarda los cambios con un mensaje que describa lo que hiciste. Por ejemplo, para el grafo de la Semana 6 podrías usar el siguiente.

```powershell
git commit -m "Genera el grafo de dependencias de ReservaLab en PNG"
git push -u origin HEAD
git rev-parse HEAD
```

## Qué revisar en GitHub

- Que la rama incluya `src/`, `frontend/`, `tests/`, `scripts/`, `docs/`, el README, la configuración y `package-lock.json`.
- Que el profesor pueda abrir el repositorio y que los integrantes hayan aceptado la invitación.
- Que el último commit de la rama coincida con el que aparece en la nota para Moodle.
- Que la [bitácora](bitacora.md) tenga la fecha y los resultados de las pruebas de esa versión.

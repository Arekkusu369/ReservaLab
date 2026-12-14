const database = '(^|/)node_modules/(mongoose|mongodb|connect-mongo|pg)/';
const http = '(^|/)node_modules/(express|express-session|express-rate-limit|helmet)/';
module.exports = {
  forbidden: [
    {
      name: 'sin-dependencias-circulares',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'presentacion-no-accede-a-persistencia',
      severity: 'error',
      from: { path: '^src/presentation/' },
      to: { path: `^src/persistence/|${database}` },
    },
    {
      name: 'dominio-no-depende-de-capas-ni-frameworks',
      severity: 'error',
      from: { path: '^src/domain/' },
      to: { path: `^src/(?!domain/)|${http}|${database}` },
    },
    {
      name: 'sin-imports-no-resueltos',
      severity: 'error',
      from: {},
      to: { couldNotResolve: true },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
  },
};

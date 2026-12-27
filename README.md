# Portafolio de Roberto Loza

Sitio personal hecho con React, TypeScript, Vite y Tailwind CSS. Lee su contenido de la API de
[`portfolio-back`](https://github.com/Loza64/portfolio-back).

## Comandos

```bash
pnpm install
cp .env.example .env
pnpm dev            # desarrollo en http://localhost:4200 (API en http://localhost:4000)
pnpm test           # pruebas
pnpm lint           # tipos, ESLint y Prettier
pnpm build          # actualiza la copia del contenido, revisa y compila en dist/
```

## Docker

Con `VITE_API_SERVICE` definida en `.env`:

```bash
docker compose up -d --build   # http://localhost:4200
docker compose logs -f
docker compose down
```

La URL de la API queda fija al construir: si la cambias, repite el primer comando. Debe ser una dirección que abra el
navegador (`http://localhost:4000`), no el nombre de otro contenedor.

## Arquitectura

La misma del panel `react-dashboard-app`, sin sesión, permisos ni administración:

| Carpeta | Contenido |
| --- | --- |
| `src/pages` | Rutas (generouted). Una sola página: `/`, `/skills`, `/projects`... abren su sección |
| `src/features` | Secciones del sitio, cada una con sus componentes y estilos |
| `src/components/ui` | Piezas reutilizables |
| `src/api`, `src/sdk` | Servicios y cliente HTTP |
| `src/hooks`, `src/context` | Consulta de datos, tema y sección activa |
| `src/config` | Navegación, enlaces e iconos |
| `src/i18n` | Textos de la interfaz en español e inglés |
| `src/models`, `src/schemas` | Tipos y validación del formulario |

## Qué editar

- **Enlaces, foto y currículum:** `src/config/profile.ts`
- **Textos de la interfaz:** `src/i18n/es.ts` y `src/i18n/en.ts`
- **Iconos disponibles para la API:** `src/config/icons.ts`
- **Colores de cada tema:** `src/styles/index.css`
- **Proyectos, servicios, habilidades y experiencia:** en la API, con sus textos en ambos idiomas

## Contenido de respaldo

`src/data/snapshot.json` es una copia del contenido de la API. El sitio la muestra al instante y la
conserva si la API no responde. `pnpm build` la actualiza; si la API está caída, deja la anterior.

## API

La dirección está en `VITE_API_SERVICE`, dentro de `.env`, que no se sube a Git:

```bash
cp .env.example .env
```

En Vercel se define con el mismo nombre en Settings → Environment Variables. Sin ella la compilación
falla. La API debe incluir el dominio del sitio en su variable `ORIGIN`.

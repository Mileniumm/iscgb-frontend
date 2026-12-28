# ISCGB · Frontend

[![CI](https://github.com/Mileniumm/iscgb-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/Mileniumm/iscgb-frontend/actions/workflows/ci.yml)

Sistema web de gestión documental y autogestión académica para el Instituto
Superior Cura Gabriel Brochero, de Villa Cura Brochero, Córdoba.

**In English:** web app that replaces a higher education institute's paper
files. Students and teachers upload their documents, the administration reviews
them, and everyone can see what is missing. Built with Angular 21. I designed
the screens in Figma and developed most of the frontend.

![Panel del docente: documentación rechazada, totales por estado y actividad reciente](docs/capturas/panel-docente.png)

## Qué problema resuelve

El instituto manejaba los legajos en papel y planillas. Con el sistema, cada
persona sube sus documentos en PDF, Secretaría y Dirección los aprueban o los
rechazan, y todos ven en qué estado está cada trámite.

| Rol | Qué puede hacer |
| --- | --- |
| **Alumno** | Subir su documentación, pedir certificados y consultar el calendario de parciales |
| **Docente** | Completar su legajo, justificar inasistencias, entregar programas y responder a las mesas de examen |
| **Secretaría** | Controlar legajos, cargar materias, armar mesas de examen y definir el límite de parciales por día |
| **Dirección** | Ver el estado general, revisar justificativos y administrar usuarios y suplencias |

## Capturas

Los datos son inventados.

| Control de legajos | Calendario de parciales |
| --- | --- |
| ![Legajos por persona, con sus documentos por estado](docs/capturas/control-legajos.png) | ![Calendario con días libres, con un parcial y completos](docs/capturas/calendario-parciales.png) |
| **Panel de Dirección** | **Modo oscuro** |
| ![Justificativos pendientes, totales y personas del instituto](docs/capturas/panel-director.png) | ![Panel del docente en modo oscuro](docs/capturas/panel-docente-oscuro.png) |

<img src="docs/capturas/panel-alumno-celular.png" alt="Panel del alumno en un celular" width="260">

## Mi rol

Soy [Milena Previgliano](https://github.com/Mileniumm). Diseñé en Figma todas las
pantallas del sistema y desarrollé la mayor parte del frontend.

Fue un trabajo en equipo, para Práctica Profesionalizante II de la Tecnicatura
Superior en Desarrollo de Software. Esta es mi copia de portafolio: el
repositorio original es
[AnahidBG/ISCGB_Frontend](https://github.com/AnahidBG/ISCGB_Frontend) y la API
en .NET 10, hecha por mis compañeros, está en
[AnahidBG/ISCGB_Backend](https://github.com/AnahidBG/ISCGB_Backend). El
historial conserva la autoría de cada integrante; los DNI y los enlaces internos
se reemplazaron por datos de ejemplo.

## Tecnologías

Angular 21 (standalone, signals y sin `zone.js`), TypeScript, Tailwind CSS v4,
formularios reactivos, RxJS y Vitest.

## Probarlo sin backend

```bash
npm install
npm run demo
```

Se abre en <http://localhost:4200>. Entrá con cualquiera de estos DNI de prueba
y la contraseña `Test1234`:

| DNI | Rol |
| --- | --- |
| `11111111` | Docente |
| `22222222` | Alumno |
| `33333333` | Director |
| `44444444` | Secretario |
| `55555555` | Director y Docente a la vez |
| `66666666` | Sin ningún rol |

Los datos viven en memoria: al recargar la página se vuelve al inicio.
Certificados y reconocimiento de saberes todavía necesitan la API.

## Correrlo con la API

```bash
npm start        # usa la API en http://localhost:5231
npm test         # tests con Vitest
npm run build    # compilación de producción
```

La dirección de la API está solo en
[`src/app/core/configuracion/api.ts`](src/app/core/configuracion/api.ts).

## Decisiones técnicas

- **Las pantallas no conocen la API.** Cada dominio tiene un servicio abstracto
  con una versión HTTP y, en casi todos, otra simulada. Las pantallas dependen
  del abstracto, así que la demo cambia los servicios en un solo archivo,
  [`app.config.demo.ts`](src/app/app.config.demo.ts), sin tocar ningún
  componente. Es inversión de dependencias, la D de SOLID.
- **Los datos de la API se traducen en el borde.** El servicio HTTP convierte la
  respuesta en modelos propios. Si el backend cambia un nombre, se corrige ahí.
- **Contenedor y presentacionales.** Un componente maneja el estado y los demás
  reciben datos y emiten eventos, lo que los hace más fáciles de probar.
- **Colores por nombre.** Los componentes no eligen colores hexadecimales: usan
  los tokens de `src/styles.scss`. Por eso el modo oscuro se define en un lugar.

Los patrones están explicados en
[`docs/patrones-frontend.md`](docs/patrones-frontend.md).

## Cómo está organizado

```text
src/app/
├── core/        servicios por dominio, guards, interceptores y las URLs de la API
├── shared/ui/   componentes reutilizables: botón, insignia de estado, estructura del panel
└── features/    las pantallas, agrupadas por rol y por trámite
```

Tres reglas sostienen esa estructura.

Un componente de un feature no se importa desde otro feature. Si dos lo
necesitan, se muda a `shared/`.

Cada pantalla tiene un componente contenedor, que conoce los servicios y maneja
el estado, y componentes presentacionales en `partes/`, que solo reciben datos
y emiten eventos. En el login, `Login` es el contenedor y `FormularioLogin` y
`PanelBienvenida` son presentacionales.

Ningún componente escribe un color hexadecimal. Los colores están en el bloque
`@theme` de [`src/styles.scss`](src/styles.scss) y se usan por su clase:
`bg-principal`, `text-texto-suave`, `border-borde`.

Los archivos van en kebab-case y sin el sufijo `.component`: `login.ts`, no
`login.component.ts`. Es lo que genera el CLI de Angular 21.

## Documentación

- [`docs/ISCGB-PROJECT.md`](docs/ISCGB-PROJECT.md): alcance, roles y sprints.
- [`docs/como-probar.md`](docs/como-probar.md): cómo levantar todo y probarlo
  paso a paso.
- [`docs/contrato-api.md`](docs/contrato-api.md): los endpoints tal como están
  hoy.
- [`docs/alineacion-sprint-2.md`](docs/alineacion-sprint-2.md): qué está hecho
  y qué le falta al backend.
- [`docs/patrones-frontend.md`](docs/patrones-frontend.md): los patrones de
  diseño que el código ya usa.
- [`docs/design-system.md`](docs/design-system.md): colores, tipografía y
  componentes.
- [`docs/guia-pantalla-nueva.md`](docs/guia-pantalla-nueva.md): qué revisar
  antes de armar una pantalla.
- [`CLAUDE.md`](CLAUDE.md): convenciones para quien trabaje con un agente de IA.

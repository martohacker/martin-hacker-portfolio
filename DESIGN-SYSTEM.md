# Design system V3

## Color

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F4F4F5` | `#09090B` |
| `--surface` | `#FFFFFF` | `#141416` |
| `--fg` | `#18181B` | `#FAFAFA` |
| `--muted` | `#52525B` | `#A1A1AA` |
| `--border` | zinc 12% | white 10% |
| `--accent` | `#4338CA` | `#818CF8` |
| `--accent-fg` | `#FFFFFF` | `#09090B` |

Light usa indigo-700 para texto/botón sobre fondo claro (AA). Dark usa el acento pedido `#818CF8` con texto `#09090B` en botones.

## Tipo

- Geist Sans: UI y display.
- Geist Mono: eyebrows, estado, labels de stack y diagrama.

Escala: H1 5xl–7xl / 500; H2 3xl; cards 2xl–4xl; UI 14px.

## Layout

Max 1120px. Grid asimétrico en hero (1.05 / 0.95). Superficies con borde 1px, radio 8px en controles, 16px en el diagrama. Sin sombras de neón.

## Movimiento (V3.1)

150ms en hover de bordes/links. Diagrama: nodos en cascada + trazo ~1.15s + pulse en el enlace Frontend↔Backend. Todo anulado con `prefers-reduced-motion`.

## Media

Sin archivos: composición tipográfica sobre gradiente + grilla. Con archivos: cover en card; galería en caso (`desktop` / `mobile` / `diagram`). No hay placeholders grises en producción.

## Marca MH

Monograma geométrico (trazo M + H) en SVG. Favicon e OG: “MH” sobre `#09090B` con acento `#818CF8`.

## Componentes

`Mark`, `BrandLink`, `Button`, `Tag`, `Nav`, `HeroDiagram`, `ProjectCard`, `ContactForm`, `SiteFooter`, `ThemeToggle`, `LocaleSwitch`.

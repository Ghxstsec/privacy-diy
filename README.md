# privacy-diy

Web estática sobre declouding, homelab e IA local: builds de PC por presupuesto, calculadora de memoria y tokens/s, catálogo de modelos y cuantizaciones, modelos sin censura, stack RAG, apps self-hosted, servicios sin KYC y VPNs orientadas al anonimato.

- **Sin afiliados, sin cookies, sin analíticas.**
- **Sin peticiones a terceros**: no usa CDN, fuentes externas ni analíticas. La CSP lo impone.
- **Funciona abriendo `index.html` directamente** o desde cualquier hosting estático: GitHub Pages, Codeberg Pages o tu propio servidor/onion.

## Estructura

```
*.html                  Una página por sección (generadas con scripts/gen_pages.py)
  index.html            Portada
  builds.html           Builds + tabla de componentes y precios
  configurador.html     Configurador de builds
  calculadora.html      Calculadora de memoria/tok/s + cuantización
  modelos.html          Modelos + variantes sin censura
  software.html         Motores, interfaces, RAG, voz, imagen
  selfhost.html         Apps self-hosted
  sin-kyc.html          Servicios sin KYC
  vpn.html              VPNs
  anonimato.html        Guía OPSEC + metodología
assets/js/
  core.js               Utilidades, i18n, motor de listas, estimación de rendimiento
  layout.js             Cabecera, navegación, selector de idioma, búsqueda global, pie
  sections.js           Render de cada sección (sólo actúa si su contenedor existe)
  configurator.js       Configurador
data/
  hardware.js           Componentes, precios, builds, perfiles de la calculadora
  models.js             Modelos, cuantizaciones, variantes sin censura
  software.js · services.js · vpns.js · content.js
  i18n/ui.js            Textos de interfaz (es, en)
  i18n/content-en.js    Textos editoriales en inglés
  i18n/en/*.js          Traducciones de los datos al inglés
scripts/gen_pages.py    Plantilla común de las páginas
```

## Idiomas

- El idioma se elige con `?lang=`; si no viene, se usa el guardado o el del navegador.
- Español es el idioma base: los textos en español están en el HTML y en `data/*.js`.
- Para añadir un idioma (p. ej. `fr`):
  1. Copia el bloque `en` de `data/i18n/ui.js` como `fr` y tradúcelo.
  2. Crea `data/i18n/content-fr.js` y `data/i18n/fr/*.js` copiando los de `en`.
  3. Añade esos ficheros a la lista `DATA` de `scripts/gen_pages.py` y regenera las páginas con `python3 scripts/gen_pages.py`.

  Lo que no esté traducido se muestra en español.

## Desarrollo

```bash
npm install
npm run dev     # recompila el CSS al guardar
npm run build   # CSS minificado
```

Las clases de Tailwind se escanean en `index.html`, `assets/js/**` y `data/**`.

## Actualizar precios

Edita `data/hardware.js`: los campos `eur`, `usedEur`, `usd` y `sources` de cada componente, los `eur` de las piezas de cada build y la fecha en `DATA.updated`. El total de cada build se calcula automáticamente. Para que una build se pueda abrir en el configurador, su campo `cfg` debe apuntar a ids del catálogo.

## Sin afiliados

La web no tiene enlaces de afiliado ni patrocinios. Los botones "Comparar precio" llevan a un comparador neutro (geizhals.eu).


## Fiabilidad de los datos

Revisado el 28 de noviembre de 2026.

- Los datos marcados "(verificar)" o "sin verificar" proceden sólo de fuentes secundarias.
- Los precios de RAM y GPU cambian a diario.
- Las velocidades "medido" vienen de benchmarks públicos de llama.cpp; las "estimado", de la fórmula de ancho de banda calibrada con esos benchmarks.

## Publicar

`npm run build:site` genera `_site/`: sólo lo que se publica, con las cabeceras de seguridad.

### Cloudflare Pages (recomendado)

Funciona con repos privados, es gratis, no tiene límite de tráfico y permite uso comercial.

1. dash.cloudflare.com → Workers & Pages → Create → Pages → **Connect to Git** → elige este repo.
2. Rellena:
   - Framework preset: `None`
   - Build command: `npm run build:site`
   - Build output directory: `_site`
3. Deploy. Cada push a `main` se publica solo, y cada pull request tiene su propia URL de vista previa.

Las cabeceras (CSP, `no-referrer`, HSTS…) salen de `_headers`. No actives Cloudflare Web Analytics: la web promete cero analíticas.

### Vercel

vercel.com → Add New → Project → importa el repo. `vercel.json` ya define el build, la carpeta de salida y las cabeceras.

El plan gratuito (Hobby) es sólo para uso no comercial.

### GitHub Pages

Es gratis si el repo es público.

1. Settings → Pages → Source: **GitHub Actions**.
2. Lanza el workflow "Deploy to GitHub Pages" a mano, o vuelve a activar su disparador `push`.


## Contribuir

Los precios caducan rápido. Si ves un dato desactualizado o erróneo, abre un issue o una pull request con la fuente.

## Licencia

- **Código** (`*.html`, `assets/`, `scripts/`): [MIT](LICENSE).
- **Datos y textos** (`data/`): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Puedes reutilizarlos citando la fuente y con la misma licencia.


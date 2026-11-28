# privacy-diy

Web estática sobre declouding, homelab e IA local: builds de PC por presupuesto, calculadora de memoria y tokens/s, catálogo de modelos y cuantizaciones, modelos sin censura, stack RAG, apps self-hosted, servicios sin KYC y VPNs orientadas al anonimato.

- **Sin peticiones a terceros**: no usa CDN, fuentes externas ni analíticas. La CSP lo impone.
- **Funciona abriendo `index.html` directamente** o desde cualquier hosting estático: GitHub Pages, Codeberg Pages o tu propio servidor/onion.

## Estructura

```
index.html            Página (secciones + contenedores)
assets/js/app.js      Buscadores, filtros, calculadora, render
assets/css/styles.css CSS compilado (commiteado, no hace falta compilar para publicar)
src/input.css         Fuente Tailwind
data/
  hardware.js         Componentes, precios, builds y perfiles de la calculadora
  models.js           Modelos, cuantizaciones, variantes sin censura
  software.js         Motores, interfaces, RAG, voz, imagen
  services.js         Servicios sin KYC y apps self-hosted
  vpns.js             VPNs con veredicto
  content.js          Textos editoriales
  affiliates.js       Configuración de afiliados (desactivada)
```

## Desarrollo

```bash
npm install
npm run dev     # recompila el CSS al guardar
npm run build   # CSS minificado
```

Las clases de Tailwind se escanean en `index.html`, `assets/js/**` y `data/**`.

## Actualizar precios

Edita `data/hardware.js`: los campos `eur`, `usedEur`, `usd` y `sources`, y la fecha en `DATA.updated`. El total de cada build se calcula automáticamente.

## Afiliados

En `data/affiliates.js`:

1. Pon `enabled: true`.
2. Rellena `links['<id>'] = { url, store }`, donde `<id>` es el campo `id` de un componente, una VPN o un servicio.
3. Opcionalmente, añade un `tag` de tienda para generar enlaces de búsqueda.

Los enlaces de afiliado salen con `rel="sponsored nofollow"` y marcados como "afiliado". Las VPNs con veredicto "Evitar" nunca muestran enlace de afiliado: el código lo impide.

## Fiabilidad de los datos

Revisado el 28 de noviembre de 2026.

- Los datos marcados "(verificar)" o "sin verificar" proceden sólo de fuentes secundarias.
- Los precios de RAM y GPU cambian a diario.
- Las velocidades "medido" vienen de benchmarks públicos de llama.cpp; las "estimado", de la fórmula de ancho de banda calibrada con esos benchmarks.

## Publicar en GitHub Pages

El workflow `.github/workflows/pages.yml` compila el CSS y despliega la web en cada push a `main`.

Para activarlo, ve a **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**.

GitHub Pages en un repositorio privado requiere un plan de pago (Pro/Team). Aun así, la web publicada será pública.

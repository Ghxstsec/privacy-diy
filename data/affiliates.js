/*
 * Configuración de enlaces de afiliado.
 *
 * Cómo activarlos en el futuro:
 *   1. Pon `enabled: true`.
 *   2. Rellena `links[<id del producto>]` con la URL de afiliado. El id es el
 *      campo `id` de cada componente en data/hardware.js, cada servicio en
 *      data/services.js o cada VPN en data/vpns.js.
 *   3. (Opcional) Rellena `tags` para que se genere automáticamente el enlace
 *      a partir de la búsqueda (p.ej. tag de Amazon Associates).
 *
 * Mientras `enabled` sea false, la web NO muestra ningún enlace de afiliado:
 * sólo enlaces neutros (web oficial o comparador de precios sin tracking).
 *
 * Todos los enlaces de afiliado se renderizan con
 *   rel="sponsored nofollow noopener noreferrer"
 * y se marcan visualmente como "afiliado", tal y como exige la transparencia
 * mínima (y la normativa de publicidad en la UE).
 *
 * Regla editorial: un enlace de afiliado NUNCA cambia una recomendación.
 * Las VPNs marcadas como "Evitar" no deben tener enlace de afiliado.
 */
window.AFFILIATES = {
  enabled: false,
  disclosure:
    'Algunos enlaces son de afiliado: si compras a través de ellos, la web recibe una comisión sin coste extra para ti. No cambia las recomendaciones.',
  // Plantillas por tienda. {q} = búsqueda URL-encoded, {tag} = tu tag.
  stores: {
    amazon_es: { label: 'Amazon.es', template: 'https://www.amazon.es/s?k={q}&tag={tag}', tag: '' },
    pccomponentes: { label: 'PcComponentes', template: 'https://www.pccomponentes.com/buscar/?query={q}', tag: '' },
  },
  // Enlaces concretos por id de producto: { url, store }
  links: {
    // 'gpu-rtx-3090': { url: 'https://...', store: 'Amazon.es' },
  },
};

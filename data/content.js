/* Textos editoriales que no son tablas. Se inyectan en el HTML al cargar. */
window.CONTENT = {
  anon: [
    {
      t: '1 · Compra el hardware sin dejar rastro',
      b: 'Segunda mano en mano (Wallapop/foros) pagando en efectivo, o tienda física en efectivo. Evita registrarte en marketplaces con tu nombre si no hace falta. Una GPU no lleva tu identidad, pero la factura online y la cuenta de la tienda sí.',
    },
    {
      t: '2 · Descarga modelos sin cuenta',
      b: 'La mayoría de repos de Hugging Face (bartowski, unsloth, etc.) se descargan sin login. Sólo los modelos "gated" (algunos Llama/Gemma) piden cuenta: busca re-subidas GGUF de la comunidad o usa la alternativa de otra familia. Descarga a través de Tor o VPN si no quieres que HF vea tu IP. Verifica el SHA256 del fichero.',
    },
    {
      t: '3 · Corta la telemetría',
      b: 'Ollama, llama.cpp, KoboldCpp y Open WebUI funcionan 100 % offline. LM Studio es gratuito pero de código cerrado. Para máxima garantía, bloquea la salida a internet del equipo de IA en el firewall (OPNsense / nftables) una vez descargados los modelos.',
    },
    {
      t: '4 · Acceso remoto sin abrir puertos',
      b: 'WireGuard en tu router o Headscale (servidor Tailscale self-hosted) para entrar a tu homelab desde el móvil. No expongas Open WebUI ni Ollama (puerto 11434) directamente a internet: hay miles de instancias abiertas indexadas por Shodan.',
    },
    {
      t: '5 · Sistema operativo y disco',
      b: 'Linux (Debian, Fedora, NixOS) o Proxmox como hipervisor. Cifrado completo del disco con LUKS. Si usas Windows, desactiva telemetría y Recall; mejor aún, no uses Windows para el servidor.',
    },
    {
      t: '6 · Pagos y compartimentación',
      b: 'Para servicios de pago: Monero > efectivo por correo > BTC con buena higiene (coinjoin / Lightning) > tarjeta prepago. Un alias de correo distinto por servicio. Nunca reutilices el número de teléfono personal.',
    },
  ],
  method: [
    'Precios: consultados en tiendas españolas/UE y mercados de segunda mano en la fecha indicada. Las tiendas cambian precios a diario y el mercado de RAM/GPU está muy tensionado por la demanda de centros de datos de IA, así que tómalos como rango, no como precio exacto.',
    'Velocidades (tok/s): proceden de benchmarks públicos de llama.cpp / comunidad cuando existen (enlazados en cada build). La calculadora usa la fórmula teórica basada en ancho de banda con una eficiencia del 55–75 %; sirve para comparar, no para prometer.',
    'Memoria de modelos: tamaño de pesos = parámetros × bits por peso ÷ 8, contrastado con tamaños reales de ficheros GGUF publicados. El KV cache depende de la arquitectura (capas, cabezas KV, atención híbrida) y se estima por modelo cuando hay datos.',
    'Servicios sin KYC y VPNs: verificados contra sus webs oficiales y kycnot.me. Las políticas cambian sin avisar: revisa siempre los términos antes de pagar.',
    'Afiliados: el sistema está preparado pero desactivado. Si se activa, cada enlace irá marcado y no cambiará ninguna recomendación. Las VPNs marcadas como "Evitar" nunca llevarán enlace de afiliado.',
  ],
};

/* Textos editoriales en español. Las traducciones viven en data/i18n/content-<lang>.js
 * como window.CONTENT.<lang> = { ...mismas claves... }. */
window.CONTENT = window.CONTENT || {};
window.CONTENT.es = {
  securityIntro: `
    <div class="grid gap-6 md:grid-cols-3">
      <div>
        <div class="kicker">Qué significan las etiquetas</div>
        <p class="mt-3"><strong class="text-slate-200">Pentesting</strong>: modelos con pruebas publicadas en tareas ofensivas (CTFs, CyberGym, explotación, pentest en entornos reales). <strong class="text-slate-200">Análisis de código</strong>: buenos revisando código, detectando vulnerabilidades o proponiendo parches.</p>
        <p class="mt-2">Las cifras de CyberGym de finales de 2026 (75–90 %) usan el harness de cada fabricante y <strong class="text-slate-200">no se pueden comparar entre sí</strong>: el paper original daba un máximo de ~10–30 %.</p>
      </div>
      <div>
        <div class="kicker">Rechazos y modelos sin censura</div>
        <p class="mt-3">gpt-oss rechaza demasiado. Palabras como "exploit" o "payload" multiplican los rechazos por 2,7 incluso en peticiones defensivas. Con Gemma 4 y Qwen3.6, el problema no suele ser que se nieguen, sino que dan respuestas más flojas.</p>
        <p class="mt-2">Las versiones abliterated reducen los rechazos y escriben mejores parches, pero <strong class="text-slate-200">no detectan más vulnerabilidades</strong>, y según el modelo pueden perder hasta 19 puntos de capacidad.</p>
      </div>
      <div>
        <div class="kicker text-amber-300">Legal: sólo con autorización</div>
        <p class="mt-3 text-amber-200/90">Que el modelo sea local no cambia la ley. Necesitas una autorización <strong>escrita, previa y con alcance definido</strong>, salvo en tus propios laboratorios y plataformas de CTF.</p>
        <p class="mt-2">España, Código Penal: art. 197 bis (acceso sin autorización), 197 ter (crear u obtener herramientas para ello), 264 y 264 bis (daños a datos y sistemas) y 264 ter. En la UE, la Directiva 2013/40/UE.</p>
        <p class="mt-2"><a href="agentes.html#agent-tools">Herramientas de pentesting con modelos locales →</a></p>
      </div>
    </div>`,
  speedMyths: [
    { myth: 'El fine-tuning hace que un modelo vaya más rápido.', reality: 'Falso. Mismo tamaño, mismos bytes por token, misma velocidad. Lo que acelera es afinar un modelo pequeño para sustituir a uno grande en una tarea concreta, o entrenar un borrador para la decodificación especulativa.' },
    { myth: 'La NPU es más rápida que la gráfica.', reality: 'Casi nunca. En Strix Halo la NPU va 4–5 veces más lenta que la iGPU, y en Intel también pierde. Sirve para ahorrar energía con modelos pequeños, y ni eso siempre.' },
    { myth: 'Juntar dos mini PCs duplica la velocidad.', reality: 'Repartir por capas suma memoria, no velocidad (suele ir más lento). Con paralelo de tensores y un enlace muy rápido (RDMA por Thunderbolt 5) se gana un +20–60 % como mucho.' },
    { myth: 'La decodificación especulativa siempre da 2–3×.', reality: 'Sólo en modelos densos y en tareas predecibles (editar código, RAG). En MoE da +20–30 %, con texto de razonamiento poco, y un borrador separado puede ir un 70 % más lento.' },
  ],
  agentsGuide: `
    <div class="grid gap-6 md:grid-cols-3">
      <div>
        <div class="kicker">Qué memoria necesitas</div>
        <ul class="mt-3 space-y-2">
          <li><strong class="text-slate-200">8–12 GB:</strong> Qwen3.5 9B o Gemma 4 12B. Valen para automatizaciones y domótica, no para programar solos.</li>
          <li><strong class="text-slate-200">16–24 GB:</strong> Qwen3.6 35B-A3B, Qwen3.8 27B, GLM-4.7-Flash o Devstral Small 2. Aquí empiezan los agentes de código útiles.</li>
          <li><strong class="text-slate-200">64–128 GB:</strong> gpt-oss-120b o Qwen3-Coder-Next, en memoria unificada o con varias GPUs.</li>
          <li><strong class="text-slate-200">256 GB o más:</strong> DeepSeek V4-Flash, MiniMax M3 o GLM-5.2, en un Mac Studio Ultra o un servidor.</li>
        </ul>
      </div>
      <div>
        <div class="kicker">El contexto manda</div>
        <p class="mt-3">Un agente acumula en el contexto cada resultado de herramienta: ficheros leídos, salidas de terminal… Con 8k no llega a ningún sitio. Calcula entre 32k y 64k como mínimo y comprueba en la <a href="calculadora.html">calculadora</a> cuánta memoria suma la KV cache. Los modelos híbridos (Qwen3.5+, Gemma 4, gpt-oss) gastan mucha menos.</p>
        <p class="mt-2">No cuantices la KV cache por debajo de q8_0: con q4_0 el tool calling empieza a fallar.</p>
      </div>
      <div>
        <div class="kicker">Stack mínimo sin cuentas</div>
        <ol class="mt-3 list-decimal space-y-2 pl-5">
          <li>Un motor con tool calling: <code class="font-mono text-slate-200">llama-server --jinja</code>, Ollama o vLLM con su parser.</li>
          <li>Un agente que hable con un endpoint compatible con OpenAI: OpenCode, Cline, Aider, Goose…</li>
          <li>Un contenedor (Docker o Podman) con sólo la carpeta del proyecto y sin acceso a internet.</li>
        </ol>
        <p class="mt-2 text-amber-300/80">Los benchmarks agénticos dependen mucho del "harness" (el programa que hace de agente). La misma puntuación con otra herramienta puede bajar 10–20 puntos.</p>
      </div>
    </div>`,
  agentSafety: [
    { t: 'Contenedor siempre', b: 'Ejecuta el agente en Docker o Podman sin root, en un devcontainer o con gVisor. Monta sólo la carpeta del proyecto, nunca tu $HOME ni ~/.ssh. Si un agente corre directamente en tu sistema, puede borrar o leer cualquier cosa a la que tenga acceso tu usuario.' },
    { t: 'Sin internet salvo el modelo', b: 'Usa --network none o un proxy que sólo deje llegar al endpoint local del modelo. Así cierras la vía más fiable para sacar datos. Escucha en 127.0.0.1 con llama-server, Ollama y mcpo, y ponles API key.' },
    { t: 'Nada de secretos', b: 'No le pases tu .env real, tokens ni claves SSH. Limpia las variables de entorno de los procesos que lanza el agente y revisa que los logs no guarden credenciales.' },
    { t: 'Asume inyección de prompts', b: 'Una web, un issue, un README o la salida de una herramienta pueden traer instrucciones escondidas. En 2026 se publicaron fallos de este tipo en agentes de código comerciales: un agente local es igual de vulnerable. Trata todo lo que lee como datos, no como órdenes.' },
    { t: 'MCP: cadena de suministro', b: 'Un servidor MCP es código que ejecutas con tus permisos. Ya hubo paquetes maliciosos (postmark-mcp copiaba en BCC todos los correos al atacante) y fallos graves (mcp-remote, CVE-2025-6514). Fija versiones, usa los de editores oficiales y revisa antes de actualizar.' },
    { t: 'Aprobación humana', b: 'Mantén la confirmación paso a paso para comandos de shell, escrituras fuera del proyecto, git push y llamadas de red. Los modos "yolo" o de aprobación automática, sólo en un sandbox desechable.' },
  ],
  quantExplainer: `
    <p>Cuantizar es guardar cada peso del modelo con menos bits. Un modelo de 32B en FP16 ocupa ~64 GB; en Q4_K_M, ~19 GB, con una pérdida de calidad pequeña.</p>
    <p class="font-mono text-slate-200">Memoria ≈ params(B) × bpw ÷ 8 + KV cache + ~1 GB</p>
    <p><strong class="text-slate-200">KV cache</strong>: la memoria que crece con el contexto. Con 32k tokens puede sumar varios GB en modelos clásicos; los híbridos (Qwen3.5+, Gemma 4, gpt-oss) gastan entre 4 y 8 veces menos. Cuantizarla a q8_0 la reduce a la mitad casi sin pérdida.</p>
    <p><strong class="text-slate-200">Regla práctica</strong>: mejor un modelo más grande en Q4 que uno pequeño en Q8. Por debajo de ~3 bpw la calidad cae rápido, salvo en modelos muy grandes (más de 100B).</p>
    <p><strong class="text-slate-200">Formatos</strong>: GGUF (llama.cpp, Ollama, LM Studio; CPU+GPU), EXL2/EXL3 (sólo GPU NVIDIA, muy rápido), AWQ/GPTQ (vLLM), MLX (Mac), MXFP4 (nativo de gpt-oss).</p>`,
  nokycIntro:
    'Hemos revisado nokyc.com y <strong class="text-slate-200">no es un directorio de privacidad</strong>: es una web de afiliados de casinos y apuestas sin verificación. Por eso no la usamos. El directorio de referencia de verdad es <a href="https://kycnot.me" target="_blank" rel="noopener noreferrer nofollow">kycnot.me</a> (open source, también disponible como .onion). "Sin KYC" casi nunca significa "nunca": muchos servicios piden identificación si superas ciertos límites o si te marcan. Lo indicamos en cada caso.',
  vpnIntro:
    'Una VPN <strong class="text-slate-200">no te hace anónimo</strong>: traslada la confianza de tu operadora a la empresa de VPN. Por eso aquí lo que cuenta es quién es esa empresa y cuánto sabe de ti: cuenta sin email, pago en efectivo o Monero, auditorías, clientes open source y nada de trucos comerciales (descuentos con cuenta atrás, renovaciones al triple o webs de reseñas propias). Para el anonimato de verdad, Tor. Esta web no tiene enlaces de afiliado: no cobramos de ninguna VPN.',
  abliteration: `
    <p><strong class="text-slate-200">Qué es:</strong> en un LLM, la negativa a responder depende de una sola "dirección" en sus activaciones internas (Arditi et al., 2024). La <em>abliteration</em> calcula esa dirección y la elimina de los pesos, sin reentrenar el modelo. <a href="https://huggingface.co/blog/mlabonne/abliteration" target="_blank" rel="noopener noreferrer nofollow">Guía de mlabonne</a>.</p>
    <p><strong class="text-slate-200">Fine-tune neutral</strong> (Hermes, Dolphin): en vez de quitar esa dirección, reentrenan el modelo para que no rechace. Suele conservar mejor el razonamiento y el uso de herramientas.</p>
    <p><strong class="text-slate-200">Coste:</strong> se pierde algo de calidad, normalmente de 1 a 3 puntos en benchmarks; matemáticas, uso de herramientas y otros idiomas suelen salir peor parados. Además, el modelo también deja de decir "no lo sé" y alucina más. Mira la divergencia KL en la ficha del modelo.</p>
    <p class="text-amber-300/80"><strong>Legal:</strong> la licencia del modelo base sigue aplicando. La licencia de NVIDIA (Nemotron) deja de valer si le quitas las salvaguardas. Generar contenido ilegal sigue siendo delito, lo genere el modelo que lo genere. Y si publicas un modelo modificado, pasas a ser tú quien lo distribuye.</p>`,
  rag: `
    <div class="grid gap-6 md:grid-cols-2">
      <div>
        <div class="kicker">RAG local en 5 piezas</div>
        <ol class="mt-3 list-decimal space-y-2 pl-5">
          <li><strong class="text-slate-200">Ingesta:</strong> PDFs, notas o correo → texto (Paperless-ngx, Docling, unstructured).</li>
          <li><strong class="text-slate-200">Chunking:</strong> trozos de 500–1.000 tokens que se solapen un 10–15 %.</li>
          <li><strong class="text-slate-200">Embeddings:</strong> Qwen3-Embedding 0.6B o bge-m3 (ambos multilingües y bien en español).</li>
          <li><strong class="text-slate-200">Vector DB:</strong> Qdrant, Chroma o pgvector. Recupera de 20 a 50 trozos y pásalos por un <em>reranker</em> para quedarte con 5–8.</li>
          <li><strong class="text-slate-200">LLM:</strong> uno con contexto largo y que siga bien las instrucciones (Qwen3.8 27B, Gemma 4, gpt-oss).</li>
        </ol>
      </div>
      <div>
        <div class="kicker">Stack recomendado sin cuentas</div>
        <ul class="mt-3 space-y-2">
          <li><strong class="text-slate-200">Fácil:</strong> Ollama + Open WebUI (trae RAG integrado) + SearXNG para búsqueda web.</li>
          <li><strong class="text-slate-200">Escritorio:</strong> Jan o AnythingLLM (con la telemetría desactivada).</li>
          <li><strong class="text-slate-200">Avanzado:</strong> llama-server + Qdrant + reranker + tu propio pipeline (LlamaIndex/Haystack).</li>
          <li><strong class="text-slate-200">Memoria:</strong> el RAG pide poca. Un modelo de embeddings de 0,6B ocupa menos de 1,5 GB y puede ir en CPU, así dejas la GPU libre para el LLM.</li>
        </ul>
      </div>
    </div>`,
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
    'Sin afiliados ni patrocinios: ningún enlace de esta web genera comisiones, y los enlaces "Comparar precio" van a un comparador neutro (geizhals.eu). El código y los datos son abiertos: si ves un error, abre un issue o una pull request.',
  ],
};

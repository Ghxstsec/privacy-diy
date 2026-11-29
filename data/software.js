/* Software para IA local. Licencias comprobadas en el LICENSE de cada repositorio (nov 2026). */
window.DATA = window.DATA || {};
window.DATA.software = [
  // Motores
  { name: 'llama.cpp', url: 'https://github.com/ggml-org/llama.cpp', cat: 'Motor', license: 'MIT', offline: true, note: 'La base de casi todo. Funciona con CUDA, ROCm, Vulkan, Metal y CPU, e incluye llama-server compatible con la API de OpenAI. Usa --n-cpu-moe para pasar expertos a la RAM.' },
  { name: 'ik_llama.cpp', url: 'https://github.com/ikawrakow/ik_llama.cpp', cat: 'Motor', license: 'MIT', offline: true, note: 'Fork más rápido para MoE en configuraciones CPU+GPU híbridas.' },
  { name: 'Ollama', url: 'https://github.com/ollama/ollama', cat: 'Motor', license: 'MIT', offline: true, note: 'Lo más fácil para empezar. El uso local no requiere cuenta; sólo la piden los modelos "cloud" y subir modelos.' },
  { name: 'vLLM', url: 'https://github.com/vllm-project/vllm', cat: 'Motor', license: 'Apache 2.0', offline: true, note: 'Para servir a varios usuarios en GPU (AWQ/GPTQ/FP8). Muy rápido con muchas peticiones a la vez.' },
  { name: 'SGLang', url: 'https://github.com/sgl-project/sglang', cat: 'Motor', license: 'Apache 2.0', offline: true, note: 'Alternativa a vLLM. En DGX Spark es ~13 % más rápido que llama.cpp.' },
  { name: 'ExLlamaV3 + TabbyAPI', url: 'https://github.com/turboderp-org/exllamav3', cat: 'Motor', license: 'MIT', offline: true, note: 'Formato EXL3: la mejor calidad por bit entre 2 y 4 bpw. Sólo NVIDIA.' },
  { name: 'mlx-lm', url: 'https://github.com/ml-explore/mlx-lm', cat: 'Motor', license: 'MIT', offline: true, note: 'Para Mac: suele ir más rápido que GGUF en Apple Silicon.' },
  { name: 'Halogen', url: 'https://github.com/peonist-ai/halogen-flash-server', cat: 'Motor', license: 'Propietaria (gratis, binario cerrado)', offline: false, note: 'Motor hecho sólo para Strix Halo y unos pocos modelos (Qwen3.8-Flash-Next, Qwen3.8-27B). Según sus autores va 2–3× más rápido que llama.cpp. Su licencia promete cero telemetría y ninguna conexión saliente, pero el código no se puede auditar: ejecútalo con --network none.' },
  { name: 'KoboldCpp', url: 'https://github.com/LostRuins/koboldcpp', cat: 'Motor', license: 'AGPL-3.0', offline: true, note: 'Un solo ejecutable con LLM, imagen y voz. Popular para rol y escritura.' },
  // Interfaces
  { name: 'Open WebUI', url: 'https://github.com/open-webui/open-webui', cat: 'Interfaz', license: 'BSD-3 + cláusula de marca', offline: true, note: 'Un ChatGPT en casa con RAG, búsqueda web (SearXNG), voz y multiusuario. Ojo: su licencia ya no es OSI, aunque sigue siendo gratis para uso propio.' },
  { name: 'Jan', url: 'https://github.com/janhq/jan', cat: 'Interfaz', license: 'Apache 2.0', offline: true, note: 'App de escritorio 100 % local y open source.' },
  { name: 'LM Studio', url: 'https://lmstudio.ai', cat: 'Interfaz', license: 'Propietaria (gratis)', offline: false, note: 'Muy cómoda y funciona offline tras descargar los modelos, pero el código es cerrado: no puedes auditar qué hace.' },
  { name: 'AnythingLLM', url: 'https://github.com/Mintplex-Labs/anything-llm', cat: 'Interfaz', license: 'MIT', offline: false, note: 'RAG de escritorio muy fácil. Trae telemetría anónima activada: desactívala con DISABLE_TELEMETRY=true.' },
  { name: 'LibreChat', url: 'https://github.com/danny-avila/LibreChat', cat: 'Interfaz', license: 'MIT', offline: true, note: 'Interfaz multi-proveedor self-hosted con cuentas locales.' },
  { name: 'SillyTavern', url: 'https://github.com/SillyTavern/SillyTavern', cat: 'Interfaz', license: 'AGPL-3.0', offline: true, note: 'Para rol y personajes.' },
  // RAG
  { name: 'Qwen3-Embedding (0.6B/4B/8B)', url: 'https://huggingface.co/Qwen', cat: 'RAG · embeddings', license: 'Apache 2.0', offline: true, note: 'De lo mejor en el benchmark multilingüe MMTEB. La versión 0.6B va bien incluso en CPU.' },
  { name: 'bge-m3', url: 'https://huggingface.co/BAAI/bge-m3', cat: 'RAG · embeddings', license: 'MIT', offline: true, note: 'Multilingüe, con vectores densos y dispersos y 8K de contexto. Muy probado en español.' },
  { name: 'nomic-embed-text', url: 'https://huggingface.co/nomic-ai', cat: 'RAG · embeddings', license: 'Apache 2.0', offline: true, note: 'Ligero. Viene por defecto en muchos tutoriales de Ollama.' },
  { name: 'Qwen3-Reranker / bge-reranker-v2-m3', url: 'https://huggingface.co/BAAI/bge-reranker-v2-m3', cat: 'RAG · reranker', license: 'Apache 2.0', offline: true, note: 'Reordena los resultados recuperados. Suele ser la mejora más barata que puedes hacerle a un RAG.' },
  { name: 'Qdrant', url: 'https://github.com/qdrant/qdrant', cat: 'RAG · vector DB', license: 'Apache 2.0', offline: true, note: 'Rápido y en Rust. Trae telemetría activada: QDRANT__TELEMETRY_DISABLED=true.' },
  { name: 'Chroma', url: 'https://github.com/chroma-core/chroma', cat: 'RAG · vector DB', license: 'Apache 2.0', offline: true, note: 'Embebido y simple. Desactiva la telemetría con ANONYMIZED_TELEMETRY=False.' },
  { name: 'pgvector', url: 'https://github.com/pgvector/pgvector', cat: 'RAG · vector DB', license: 'PostgreSQL', offline: true, note: 'Si ya usas Postgres, no necesitas otra base de datos.' },
  // Voz
  { name: 'whisper.cpp', url: 'https://github.com/ggml-org/whisper.cpp', cat: 'Voz', license: 'MIT', offline: true, note: 'Transcripción en local. large-v3-turbo va muy bien en español.' },
  { name: 'Piper', url: 'https://github.com/OHF-Voice/piper1-gpl', cat: 'Voz', license: 'GPL-3.0', offline: true, note: 'TTS ligero con voces en español. El proyecto se ha trasladado a OHF-Voice; el repositorio antiguo está archivado.' },
  { name: 'Kokoro-82M', url: 'https://github.com/hexgrad/kokoro', cat: 'Voz', license: 'Apache 2.0', offline: true, note: 'TTS de calidad alta para su tamaño (82M). Soporta español.' },
  // Imagen
  { name: 'ComfyUI', url: 'https://github.com/comfyanonymous/ComfyUI', cat: 'Imagen', license: 'GPL-3.0', offline: true, note: 'Generación de imagen y vídeo por nodos. Modelos: FLUX.2 klein 4B y Z-Image-Turbo (Apache 2.0), Qwen-Image (Apache 2.0); FLUX.2 dev es sólo no comercial.' },
  { name: 'Heretic', url: 'https://github.com/p-e-w/heretic', cat: 'Abliteration', license: 'AGPL-3.0', offline: true, note: 'Abliteración automática de cualquier modelo en tu propio hardware.' },
];

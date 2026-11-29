#!/usr/bin/env python3
"""Genera las páginas HTML a partir de una plantilla común.
Uso: python3 scripts/gen_pages.py  (sobrescribe los .html de la raíz)
Los textos en español son el valor por defecto; data-i18n permite traducirlos (data/i18n/ui.js)."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

HEAD = """<!doctype html>
<html lang="es" class="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{title}</title>
  <meta name="description" content="{desc}" />
  <meta name="referrer" content="no-referrer" />
  <!-- Sin fuentes, scripts ni analíticas de terceros: la página no hace ninguna petición externa. -->
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'" />
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%2307090c'/%3E%3Cpath d='M9 22V10h7a4 4 0 010 8h-4' stroke='%23a3e635' stroke-width='3' fill='none'/%3E%3C/svg%3E" />
  <link rel="stylesheet" href="assets/css/styles.css" />
</head>
<body data-page="{page}">
  <a href="#main" class="btn sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50" data-i18n="skip">Saltar al contenido</a>
  <div id="site-header"></div>
  <main id="main" class="mx-auto max-w-7xl px-4">
{body}
  </main>
  <div id="site-footer"></div>
{scripts}
</body>
</html>
"""

DATA = ["data/hardware.js", "data/models.js", "data/software.js", "data/services.js",
        "data/vpns.js", "data/agents.js", "data/speed.js", "data/security.js", "data/content.js",
        "data/i18n/ui.js", "data/i18n/content-en.js", "data/i18n/en/hardware.js", "data/i18n/en/models.js", "data/i18n/en/services.js", "data/i18n/en/agents.js", "data/i18n/en/speed.js", "data/i18n/en/security.js"]
CORE = ["assets/js/core.js", "assets/js/layout.js", "assets/js/sections.js"]

def scripts(extra=()):
    return "\n".join(f'  <script src="{s}"></script>' for s in DATA + CORE + list(extra))

def header(pid, kicker, title, intro=""):
    i = f'\n      <p class="mt-3 max-w-3xl text-slate-400" data-i18n="page.{pid}.intro">{intro}</p>' if intro else ""
    return f"""    <section class="pb-6 pt-12">
      <p class="kicker" data-i18n="page.{pid}.kicker">{kicker}</p>
      <h1 class="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" data-i18n="page.{pid}.title">{title}</h1>{i}
    </section>"""

def listblock(lid, primary=True, cls=""):
    p = " data-primary" if primary else ""
    return f"""      <div id="{lid}"{p} class="{cls}">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center"><input data-search type="search" class="input sm:max-w-sm" aria-label="Buscar" data-i18n-attr="aria-label:searchLabel" /><span data-count class="font-mono text-xs text-slate-500"></span></div>
        <div data-filters class="mt-3 space-y-2"></div>
        <div data-out class="mt-4"></div>
      </div>"""

PAGES = {}

PAGES["index"] = dict(title="privacy-diy — IA local, homelab y declouding", body="""    <section class="py-14 sm:py-20">
      <p class="kicker" data-i18n="home.kicker">Declouding · Homelab · IA local</p>
      <h1 class="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl" data-i18n="home.title">Tus datos, tu hardware, <span class="text-acid-400">tus modelos</span>.</h1>
      <p class="mt-5 max-w-2xl text-lg text-slate-400" data-i18n="home.intro">Qué ordenador montar para cada modelo local, cuánta memoria necesita cada cuantización, a cuántos tokens/s irá, y cómo salir de la nube sin dar tu DNI a nadie.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a data-href="builds.html" href="builds.html" class="btn !border-acid-500 !bg-acid-500 !text-ink-950 hover:no-underline" data-i18n="home.cta.builds">Ver builds</a>
        <a data-href="configurador.html" href="configurador.html" class="btn hover:no-underline" data-i18n="home.cta.cfg">Configura tu build</a>
        <a data-href="calculadora.html" href="calculadora.html" class="btn hover:no-underline" data-i18n="home.cta.calc">¿Me cabe el modelo?</a>
      </div>
      <p class="mt-6 text-xs text-slate-500"><span data-i18n="home.prices">Precios revisados:</span> <span data-updated></span>. <span data-i18n="home.pricesNote">Varían a diario y por tienda: tómalos como orientativos.</span></p>
    </section>
    <section class="pb-10">
      <h2 class="kicker" data-i18n="home.featured">Builds destacadas</h2>
      <div id="home-builds" class="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"></div>
    </section>
    <section id="home-hub" class="space-y-10 pb-10"></section>""")

PAGES["builds"] = dict(title="Builds · privacy-diy", body=header("builds", "Hardware", "Builds por presupuesto",
    "Para IA local lo que manda es la cantidad de memoria rápida (VRAM o memoria unificada) y su ancho de banda. La CPU casi no importa si el modelo cabe en la GPU. Velocidades de generación con llama.cpp y contexto corto.") + "\n" +
    listblock("builds") + """
    <section id="componentes" class="pt-16">
      <p class="kicker" data-i18n="components.kicker">Precios</p>
      <h2 class="section-title mt-1" data-i18n="components.title">Componentes y precios actuales</h2>
      <p class="mt-2 max-w-3xl text-slate-400" data-i18n="components.intro">Precio nuevo en tiendas españolas/UE y de segunda mano. Compra en efectivo o en mano si no quieres que el equipo quede ligado a tu identidad.</p>
      <div class="card mt-6">
""" + listblock("components", primary=False) + """
      </div>
    </section>""")

PAGES["configurador"] = dict(page="configurator", title="Configurador · privacy-diy", body=header("configurator", "Herramienta", "Configurador de builds",
    "Elige las piezas y verás el precio, el consumo, si son compatibles y qué modelos podrás mover y a qué velocidad. Puedes partir de una build ya hecha.") + """
    <div id="cfg" class="pb-10"></div>""", extra=["assets/js/configurator.js"])

PAGES["calculadora"] = dict(page="calculator", title="Calculadora · privacy-diy", body=header("calculator", "Herramienta", "¿Cabe y a qué velocidad?",
    "Estimación teórica: tok/s ≈ ancho de banda × eficiencia ÷ (parámetros activos × bits ÷ 8), calibrada con benchmarks reales de llama.cpp. En MoE sólo cuentan los parámetros activos. Error típico ±30 %. Sin decodificación especulativa: con MTP o DFlash, los modelos densos pueden ir ~2× más rápido (ver Acelerar).") + """
    <div id="calc" class="card">
      <div class="grid gap-4 md:grid-cols-4">
        <label class="text-sm md:col-span-2"><span data-i18n="calc.model">Modelo</span><select id="calc-model" class="input mt-1"></select></label>
        <label class="text-sm"><span data-i18n="calc.quant">Cuantización</span><select id="calc-quant" class="input mt-1"></select></label>
        <label class="text-sm"><span data-i18n="calc.hw">Hardware</span><select id="calc-hw" class="input mt-1"></select></label>
        <label class="text-sm md:col-span-4"><span data-i18n="calc.ctx">Contexto</span>: <span id="calc-ctx-l" class="font-mono text-acid-400"></span>
          <input id="calc-ctx" type="range" min="2" max="7" step="1" value="3" class="mt-2 w-full accent-lime-500" /></label>
      </div>
      <div id="calc-out" class="mt-6"></div>
    </div>
    <section id="cuantizacion" class="pt-16">
      <p class="kicker" data-i18n="quant.kicker">Teoría útil</p>
      <h2 class="section-title mt-1" data-i18n="quant.title">Cuantización en 2 minutos</h2>
      <div class="mt-6 grid gap-6 lg:grid-cols-3">
        <div id="quant-explainer" class="card space-y-3 text-sm"></div>
        <div class="card lg:col-span-2"><div id="quants-out"></div></div>
      </div>
    </section>""")

PAGES["modelos"] = dict(page="models", title="Modelos · privacy-diy", body=header("models", "Catálogo", "Modelos de pesos abiertos",
    "Tamaños en GGUF calculados con los bits por peso reales de llama.cpp. Los modelos marcados \"(verificar)\" sólo tienen fuentes secundarias.") + """
    <div class="card">
""" + listblock("models") + """
    </div>
    <section id="seguridad" class="pt-16">
      <p class="kicker" data-i18n="security.kicker">Pentesting · Análisis de código</p>
      <h2 class="section-title mt-1" data-i18n="security.title">Modelos para seguridad ofensiva y revisión de código</h2>
      <div id="security-intro" class="card mt-6 text-sm"></div>
      <div id="security-out" class="card mt-6"></div>
    </section>
    <section id="sin-censura" class="pt-16">
      <p class="kicker">Abliterated · Uncensored</p>
      <h2 class="section-title mt-1" data-i18n="uncensored.title">Modelos sin censura</h2>
      <div class="mt-6 grid gap-6 lg:grid-cols-3">
        <div class="card space-y-3 text-sm" id="abliteration-explainer"></div>
        <div class="card lg:col-span-2">
""" + listblock("uncensored", primary=False) + """
        </div>
      </div>
    </section>""")

PAGES["agentes"] = dict(page="agents", title="Agentes · privacy-diy", body=header("agents", "Agentes", "Modelos y herramientas para agentes locales",
    "Un agente es un LLM que llama a herramientas (terminal, navegador, ficheros, APIs) en bucle hasta acabar una tarea. Para eso no basta con que el modelo sea listo: tiene que seguir el formato de llamada a herramientas sin fallos durante decenas de pasos.") + """
    <div id="agents-guide" class="card text-sm"></div>
    <section id="agent-models" class="pt-12">
      <h2 class="section-title" data-i18n="agents.modelsTitle">Modelos con buen uso de herramientas</h2>
      <p class="mt-2 max-w-3xl text-slate-400" data-i18n="agents.modelsIntro">Puntuaciones publicadas en benchmarks agénticos. Las marcadas "fabricante" no tienen confirmación independiente. Más alto es mejor; compara siempre dentro de la misma columna.</p>
      <div class="card mt-6">
""" + listblock("agentmodels") + """
      </div>
    </section>
    <section id="agent-runtimes" class="pt-12">
      <h2 class="section-title" data-i18n="agents.runtimesTitle">Soporte de tool calling por motor</h2>
      <div id="agent-runtimes-out" class="card mt-6"></div>
    </section>
    <section id="agent-tools" class="pt-12">
      <h2 class="section-title" data-i18n="agents.toolsTitle">Software de agentes que funciona en local</h2>
""" + listblock("agenttools", primary=False, cls="mt-6") + """
    </section>
    <section id="agent-safety" class="pt-12">
      <h2 class="section-title" data-i18n="agents.safetyTitle">Seguridad: un agente es un programa que ejecuta lo que le digan</h2>
      <div id="agent-safety-out" class="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3"></div>
    </section>""")

PAGES["acelerar"] = dict(page="speed", title="Acelerar · privacy-diy", body=header("speed", "Rendimiento", "Cómo sacar más velocidad a tu hardware",
    "Qué técnicas dan velocidad de verdad en mini PCs, Macs y GPUs, cuánto dan medido y a cambio de qué. Spoiler: el fine-tuning por sí solo no acelera un modelo.") + """
    <div id="speed-myths" class="grid gap-4 md:grid-cols-2 lg:grid-cols-4"></div>
    <section id="speed-techniques" class="pt-12">
      <h2 class="section-title" data-i18n="speed.techTitle">Técnicas y cuánto aportan</h2>
""" + listblock("speedtech", cls="mt-6") + """
    </section>
    <section id="speed-recipes" class="pt-12">
      <h2 class="section-title" data-i18n="speed.recipesTitle">Recetas por hardware</h2>
      <div id="speed-recipes-out" class="mt-6 grid gap-6 lg:grid-cols-2"></div>
    </section>""")

PAGES["software"] = dict(title="Software IA · privacy-diy", body=header("software", "Stack", "Software para IA local, RAG, voz e imagen") + """
    <div id="rag-guide" class="card text-sm"></div>
""" + listblock("software", cls="mt-8"))

PAGES["selfhost"] = dict(title="Self-hosting · privacy-diy", body=header("selfhost", "Declouding", "Apps self-hosted para sustituir la nube",
    "Todo lo de esta lista funciona en tu propio hardware, sin cuentas en servicios de terceros. Empieza por un mini PC o un NAS: mira las builds de homelab.") + "\n" + listblock("selfhosted"))

PAGES["sin-kyc"] = dict(page="nokyc", title="Sin KYC · privacy-diy", body=header("nokyc", "Sin KYC", "Servicios del día a día sin verificación de identidad") + """
    <div id="nokyc-intro" class="-mt-2 mb-8 max-w-3xl text-slate-400"></div>
""" + listblock("nokyc"))

PAGES["vpn"] = dict(title="VPN · privacy-diy", body=header("vpn", "Red", "VPNs pensadas para el anonimato") + """
    <div id="vpn-intro" class="-mt-2 mb-8 max-w-3xl text-slate-400"></div>
""" + listblock("vpns"))

PAGES["anonimato"] = dict(page="opsec", title="Anonimato · privacy-diy", body=header("opsec", "OPSEC", "Montarlo todo sin cuentas ni rastro") + """
    <div id="anon-guide" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"></div>
    <section id="metodologia" class="pt-16">
      <p class="kicker" data-i18n="method.kicker">Transparencia</p>
      <h2 class="section-title mt-1" data-i18n="method.title">Metodología y límites</h2>
      <div id="method" class="card mt-6 space-y-3 text-sm"></div>
    </section>""")

DESC = "Builds de PC para IA local, calculadora de tokens/s, modelos, servicios sin KYC, self-hosting y VPNs honestas. Sin cuentas, sin trackers."
for name, p in PAGES.items():
    html = HEAD.format(title=p["title"], desc=DESC, page=p.get("page", "home" if name == "index" else name),
                       body=p["body"], scripts=scripts(p.get("extra", ())))
    with open(os.path.join(ROOT, name + ".html"), "w") as fh:
        fh.write(html)
    print("wrote", name + ".html")

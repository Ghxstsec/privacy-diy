/* English editorial content. Same keys and structure as window.CONTENT.es in data/content.js. */
window.CONTENT = window.CONTENT || {};
window.CONTENT.en = {
  securityIntro: `
    <div class="grid gap-6 md:grid-cols-3">
      <div>
        <div class="kicker">What the tags mean</div>
        <p class="mt-3"><strong class="text-slate-200">Pentesting</strong>: models with published results on offensive tasks (CTFs, CyberGym, exploitation, pentesting in real environments). <strong class="text-slate-200">Code analysis</strong>: good at reviewing code, finding vulnerabilities or proposing patches.</p>
        <p class="mt-2">Late-2026 CyberGym scores (75–90 %) use each vendor's own harness and <strong class="text-slate-200">cannot be compared with each other</strong>: the original paper reported a maximum of ~10–30 %.</p>
      </div>
      <div>
        <div class="kicker">Refusals and uncensored models</div>
        <p class="mt-3">gpt-oss refuses too much. Words like "exploit" or "payload" multiply refusals by 2.7, even on defensive requests. With Gemma 4 and Qwen3.6, the problem is usually not that they refuse, but that they give weaker answers.</p>
        <p class="mt-2">Abliterated versions cut refusals and write better patches, but <strong class="text-slate-200">don't find more vulnerabilities</strong>, and depending on the model they can lose up to 19 points of capability.</p>
      </div>
      <div>
        <div class="kicker text-amber-300">Legal: only with authorization</div>
        <p class="mt-3 text-amber-200/90">Running the model locally doesn't change the law. You need authorization that is <strong>written, obtained in advance and with a defined scope</strong>, except on your own labs and CTF platforms.</p>
        <p class="mt-2">Spain, Spanish Criminal Code (Código Penal): art. 197 bis (unauthorized access), 197 ter (creating or obtaining tools for it), 264 and 264 bis (damage to data and systems) and 264 ter. In the EU, Directive 2013/40/EU.</p>
        <p class="mt-2"><a href="agentes.html#agent-tools">Pentesting tools with local models →</a></p>
      </div>
    </div>`,
  speedMyths: [
    { myth: 'Fine-tuning makes a model run faster.', reality: 'False. Same size, same bytes per token, same speed. What speeds things up is fine-tuning a small model to replace a large one on a specific task, or training a draft for speculative decoding.' },
    { myth: 'The NPU is faster than the GPU.', reality: 'Almost never. On Strix Halo the NPU is 4–5 times slower than the iGPU, and on Intel it loses too. It is for saving power with small models, and not even that always.' },
    { myth: 'Combining two mini PCs doubles the speed.', reality: 'Splitting by layers adds memory, not speed (it is usually slower). With tensor parallelism and a very fast link (RDMA over Thunderbolt 5) you gain +20–60 % at most.' },
    { myth: 'Speculative decoding always gives 2–3×.', reality: 'Only on dense models and predictable tasks (editing code, RAG). On MoE it gives +20–30 %, little on reasoning text, and a separate draft model can be 70 % slower.' },
  ],
  quantExplainer: `
    <p>Quantizing means storing each model weight with fewer bits. A 32B model in FP16 takes ~64 GB; in Q4_K_M, ~19 GB, with a small loss in quality.</p>
    <p class="font-mono text-slate-200">Memory ≈ params(B) × bpw ÷ 8 + KV cache + ~1 GB</p>
    <p><strong class="text-slate-200">KV cache</strong>: the memory that grows with context. At 32k tokens it can add several GB on classic models; hybrids (Qwen3.5+, Gemma 4, gpt-oss) use 4 to 8 times less. Quantizing it to q8_0 halves it with almost no loss.</p>
    <p><strong class="text-slate-200">Rule of thumb</strong>: a bigger model at Q4 beats a smaller one at Q8. Below ~3 bpw quality drops fast, except on very large models (over 100B).</p>
    <p><strong class="text-slate-200">Formats</strong>: GGUF (llama.cpp, Ollama, LM Studio; CPU+GPU), EXL2/EXL3 (NVIDIA GPU only, very fast), AWQ/GPTQ (vLLM), MLX (Mac), MXFP4 (native to gpt-oss).</p>`,
  nokycIntro:
    `We looked into nokyc.com and <strong class="text-slate-200">it is not a privacy directory</strong>: it's an affiliate site for no-verification casinos and betting. That's why we don't use it. The real reference directory is <a href="https://kycnot.me" target="_blank" rel="noopener noreferrer nofollow">kycnot.me</a> (open source, also available as a .onion). "No KYC" almost never means "never": many services ask for ID once you go over certain limits or get flagged. We note this for each one.`,
  vpnIntro:
    `A VPN <strong class="text-slate-200">does not make you anonymous</strong>: it moves your trust from your ISP to the VPN company. So what matters here is who that company is and how much it knows about you: account without email, payment in cash or Monero, audits, open source clients and no sales tricks (countdown discounts, renewals at triple the price or self-owned review sites). For real anonymity, use Tor. This site has no affiliate links: no VPN pays us.`,
  abliteration: `
    <p><strong class="text-slate-200">What it is:</strong> in an LLM, refusal to answer depends on a single "direction" in its internal activations (Arditi et al., 2024). <em>Abliteration</em> computes that direction and removes it from the weights, without retraining the model. <a href="https://huggingface.co/blog/mlabonne/abliteration" target="_blank" rel="noopener noreferrer nofollow">mlabonne's guide</a>.</p>
    <p><strong class="text-slate-200">Neutral fine-tune</strong> (Hermes, Dolphin): instead of removing that direction, the model is retrained so it doesn't refuse. It usually preserves reasoning and tool use better.</p>
    <p><strong class="text-slate-200">Cost:</strong> you lose some quality, usually 1 to 3 points on benchmarks; math, tool use and non-English languages tend to suffer most. The model also stops saying "I don't know" and hallucinates more. Check the KL divergence on the model card.</p>
    <p class="text-amber-300/80"><strong>Legal:</strong> the base model's license still applies. NVIDIA's license (Nemotron) is void if you remove its safeguards. Generating illegal content is still a crime, whichever model generates it. And if you publish a modified model, you become the one distributing it.</p>`,
  rag: `
    <div class="grid gap-6 md:grid-cols-2">
      <div>
        <div class="kicker">Local RAG in 5 pieces</div>
        <ol class="mt-3 list-decimal space-y-2 pl-5">
          <li><strong class="text-slate-200">Ingestion:</strong> PDFs, notes or email → text (Paperless-ngx, Docling, unstructured).</li>
          <li><strong class="text-slate-200">Chunking:</strong> chunks of 500–1,000 tokens with 10–15% overlap.</li>
          <li><strong class="text-slate-200">Embeddings:</strong> Qwen3-Embedding 0.6B or bge-m3 (both multilingual and good with Spanish).</li>
          <li><strong class="text-slate-200">Vector DB:</strong> Qdrant, Chroma or pgvector. Retrieve 20 to 50 chunks and run them through a <em>reranker</em> to keep 5–8.</li>
          <li><strong class="text-slate-200">LLM:</strong> one with long context that follows instructions well (Qwen3.8 27B, Gemma 4, gpt-oss).</li>
        </ol>
      </div>
      <div>
        <div class="kicker">Recommended stack, no accounts</div>
        <ul class="mt-3 space-y-2">
          <li><strong class="text-slate-200">Easy:</strong> Ollama + Open WebUI (built-in RAG) + SearXNG for web search.</li>
          <li><strong class="text-slate-200">Desktop:</strong> Jan or AnythingLLM (with telemetry turned off).</li>
          <li><strong class="text-slate-200">Advanced:</strong> llama-server + Qdrant + reranker + your own pipeline (LlamaIndex/Haystack).</li>
          <li><strong class="text-slate-200">Memory:</strong> RAG needs little. A 0.6B embedding model takes under 1.5 GB and can run on CPU, leaving the GPU free for the LLM.</li>
        </ul>
      </div>
    </div>`,
  anon: [
    {
      t: '1 · Buy the hardware without leaving a trail',
      b: `Second-hand, in person (Wallapop, a Spanish second-hand marketplace, or forums), paying cash, or a physical store paying cash. Avoid signing up to marketplaces under your name unless you have to. A GPU doesn't carry your identity, but the online invoice and the store account do.`,
    },
    {
      t: '2 · Download models without an account',
      b: `Most Hugging Face repos (bartowski, unsloth, etc.) download without logging in. Only "gated" models (some Llama/Gemma) require an account: look for community GGUF re-uploads or use an alternative from another family. Download over Tor or a VPN if you don't want HF to see your IP. Verify the file's SHA256.`,
    },
    {
      t: '3 · Cut off telemetry',
      b: `Ollama, llama.cpp, KoboldCpp and Open WebUI work 100% offline. LM Studio is free but closed source. For maximum assurance, block the AI machine's outbound internet access at the firewall (OPNsense / nftables) once the models are downloaded.`,
    },
    {
      t: '4 · Remote access without opening ports',
      b: `WireGuard on your router or Headscale (self-hosted Tailscale server) to reach your homelab from your phone. Don't expose Open WebUI or Ollama (port 11434) directly to the internet: there are thousands of open instances indexed by Shodan.`,
    },
    {
      t: '5 · Operating system and disk',
      b: `Linux (Debian, Fedora, NixOS) or Proxmox as hypervisor. Full disk encryption with LUKS. If you use Windows, turn off telemetry and Recall; better yet, don't use Windows for the server.`,
    },
    {
      t: '6 · Payments and compartmentalization',
      b: `For paid services: Monero > cash by mail > BTC with good hygiene (coinjoin / Lightning) > prepaid card. A different email alias for each service. Never reuse your personal phone number.`,
    },
  ],
  method: [
    `Prices: checked at Spanish/EU stores and second-hand markets on the date shown. Stores change prices daily and the RAM/GPU market is under heavy pressure from AI data center demand, so treat them as a range, not an exact price.`,
    `Speeds (tok/s): taken from public llama.cpp / community benchmarks where available (linked in each build). The calculator uses the theoretical bandwidth-based formula with 55–75% efficiency; it's for comparing, not for promising.`,
    `Model memory: weight size = parameters × bits per weight ÷ 8, checked against real file sizes of published GGUFs. KV cache depends on the architecture (layers, KV heads, hybrid attention) and is estimated per model when data is available.`,
    `No-KYC services and VPNs: verified against their official websites and kycnot.me. Policies change without notice: always check the terms before paying.`,
    `No affiliates or sponsors: no link on this site earns a commission, and the "Compare prices" links go to a neutral price comparison site (geizhals.eu). The code and data are open: if you spot a mistake, open an issue or a pull request.`,
  ],
  agentsGuide: `
    <div class="grid gap-6 md:grid-cols-3">
      <div>
        <div class="kicker">How much memory you need</div>
        <ul class="mt-3 space-y-2">
          <li><strong class="text-slate-200">8–12 GB:</strong> Qwen3.5 9B or Gemma 4 12B. Good for automations and home automation, not for coding on their own.</li>
          <li><strong class="text-slate-200">16–24 GB:</strong> Qwen3.6 35B-A3B, Qwen3.8 27B, GLM-4.7-Flash or Devstral Small 2. This is where useful coding agents start.</li>
          <li><strong class="text-slate-200">64–128 GB:</strong> gpt-oss-120b or Qwen3-Coder-Next, in unified memory or with several GPUs.</li>
          <li><strong class="text-slate-200">256 GB or more:</strong> DeepSeek V4-Flash, MiniMax M3 or GLM-5.2, on a Mac Studio Ultra or a server.</li>
        </ul>
      </div>
      <div>
        <div class="kicker">Context is king</div>
        <p class="mt-3">An agent piles every tool result into its context: files read, terminal output… With 8k it gets nowhere. Plan on 32k to 64k at minimum and check in the <a href="calculadora.html">calculator</a> how much memory the KV cache adds. Hybrid models (Qwen3.5+, Gemma 4, gpt-oss) use much less.</p>
        <p class="mt-2">Don't quantize the KV cache below q8_0: with q4_0, tool calling starts to fail.</p>
      </div>
      <div>
        <div class="kicker">Minimal account-free stack</div>
        <ol class="mt-3 list-decimal space-y-2 pl-5">
          <li>An engine with tool calling: <code class="font-mono text-slate-200">llama-server --jinja</code>, Ollama or vLLM with its parser.</li>
          <li>An agent that talks to an OpenAI-compatible endpoint: OpenCode, Cline, Aider, Goose…</li>
          <li>A container (Docker or Podman) with only the project folder and no internet access.</li>
        </ol>
        <p class="mt-2 text-amber-300/80">Agentic benchmarks depend heavily on the "harness" (the program that acts as the agent). The same score with a different tool can drop by 10–20 points.</p>
      </div>
    </div>
  `,
  agentSafety: [
    { t: 'Always use a container', b: 'Run the agent in rootless Docker or Podman, in a devcontainer or with gVisor. Mount only the project folder, never your $HOME or ~/.ssh. If an agent runs directly on your system, it can delete or read anything your user has access to.' },
    { t: 'No internet except the model', b: 'Use --network none or a proxy that only lets traffic reach the model\'s local endpoint. That closes off the most reliable way to exfiltrate data. Listen on 127.0.0.1 with llama-server, Ollama and mcpo, and give them an API key.' },
    { t: 'No secrets', b: 'Don\'t give it your real .env, tokens or SSH keys. Clear the environment variables of the processes the agent launches and make sure the logs don\'t store credentials.' },
    { t: 'Assume prompt injection', b: 'A web page, an issue, a README or a tool\'s output can carry hidden instructions. In 2026, flaws of this kind were disclosed in commercial coding agents: a local agent is just as vulnerable. Treat everything it reads as data, not as orders.' },
    { t: 'MCP: supply chain', b: 'An MCP server is code you run with your permissions. There have already been malicious packages (postmark-mcp BCC\'d every email to the attacker) and serious flaws (mcp-remote, CVE-2025-6514). Pin versions, use ones from official publishers and review before updating.' },
    { t: 'Human approval', b: 'Keep step-by-step confirmation for shell commands, writes outside the project, git push and network calls. "Yolo" or auto-approve modes belong only in a disposable sandbox.' },
  ],
};

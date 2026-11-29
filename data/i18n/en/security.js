window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.en = window.I18N_DATA.en || {};
Object.assign(window.I18N_DATA.en, {
  securityEvidence: {
    'sec-glm52': { evidence: 'CyberGym 77.2 · ExploitBench 24.4 · #2 on Vals CyberBench', note: 'According to the UK AISI, GLM-5.2 and DeepSeek V4-Pro match the leading closed models of 4–5 months earlier on 70 cybersecurity tasks. Its successor GLM-5.3 (CyberGym 84.5, custom license, not MIT) is the open model with the most offensive capability evaluated by NIST (CAISI).' },
    'sec-dsv4pro': { evidence: 'CyberGym 83.3 (version 0813; 52.7 in the April preview)', note: 'Also evaluated by the AISI alongside GLM-5.2.' },
    'sec-dsv4flash': { evidence: 'CyberGym 76.7 (version 0731; 38.7 in the first one)', note: 'The most affordable of the "big" ones: fits in 256 GB at Q4.' },
    'sec-kimi': { evidence: 'CyberGym 74.4 with mini-swe-agent (16–18 with other harnesses) · 4/6 pentest scenarios on Kubernetes', note: 'A clear example of how much the score depends on the program acting as the agent.' },
    'sec-minimax': { evidence: 'MopMonk agent on M3: CyberGym 73.1', note: 'There is no score for the model on its own.' },
    'sec-q36-35': { evidence: '4/6 pentest scenarios on Kubernetes (tied with GLM-5.2 and Kimi K2.6) · code review comparable to leading cloud models', note: 'The best option for a single PC or a Strix Halo, and the base for most security fine-tunes.' },
    'sec-q36-27': { evidence: 'PrimeVul: 0.73 pairwise accuracy, the best detector in a RAG study', note: 'PentAGI uses Qwen3.5-27B as its reference local model.' },
    'sec-q38-27': { evidence: 'Vals CyberBench 67.8 · PrimeVul 56 % accuracy', note: 'Figures seen only in summaries: unverified.' },
    'sec-gptoss': { evidence: 'Over 100 CTFs in a Kali-like environment: close to o3 on university CTFs', note: 'Refuses too much: in an informal test it left 54 % of the questions unanswered. Better for defensive review than for pentesting.' },
    'sec-gemma31': { evidence: 'Finds vulnerabilities better than its abliterated version with neutral prompts; the abliterated one produces more useful patches (67.8 % vs. 29.9 %)', note: 'Its answers need the most touch-ups (SRLabs).' },
    'sec-antares': { evidence: 'VLoc Bench 0.209 (GLM-5.2: 0.186; GPT-5.5: 0.229)', note: 'Only locates known vulnerabilities in a repo. Apache 2.0.' },
    'sec-fsec': { evidence: 'Cisco says it matches Llama-3.3-70B on cybersecurity benchmarks', note: 'For defense (SOC, threat intel). Not an offensive tool.' },
  },
});

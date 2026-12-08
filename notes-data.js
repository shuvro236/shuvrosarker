const notesData = {
  "invariants-before-exploits": {
    section: "articles",
    date: "08.2026",
    readTime: "12 MIN READ",
    title: "How to Think About Invariants Before Reading the Exploit",
    desc: "A practical framework for moving from contract code to protocol assumptions, state transitions, and invariants that define safety.",
    tags: ["SECURITY", "DEFI"],
    type: "LONG ARTICLE",
    image: {
      src: "",
      alt: "",
      caption: ""
    },
    video: {
      src: "",
      poster: "",
      caption: ""
    },
    meta: "LONG ARTICLE · 12 MIN READ · AUG 2026",
    sub: "SECURITY, DEFI · AUG 2026",
    paragraphs: [
      "An exploit proof-of-concept shows the symptom—a drained vault, a broken accounting ratio, or an unauthorized state change. Invariants describe the rules that must remain true across every valid state transition.",
      "Start by listing quantities that should be conserved or bounded (total backing assets vs. liabilities, share price monotonicity, role permissions). Then trace every external entry point that can mutate those quantities.",
      "When an invariant can be violated by combining two ordinary operations or re-entering before accounting settles, you have found a structural flaw rather than a one-off edge case."
    ]
  },
  "state-machine": {
    section: "notes",
    date: "08.2026",
    title: "Reading Solidity as a State Machine",
    desc: "Why storage layout, state transitions, and externally reachable paths matter more than isolated functions during an audit.",
    tags: ["SOLIDITY", "EVM"],
    type: "NOTE",
    meta: "NOTE · SOLIDITY & EVM",
    sub: "AUG 2026 · SOLIDITY, EVM",
    paragraphs: [
      "Functions are just transition triggers. Treating a contract as a state machine forces you to ask what state exists before a call, what state is required to enter a branch, and what state persists afterward.",
      "Pay close attention to storage slots, transient/ephemeral assumptions, and unexpected call sequences from untrusted contracts."
    ]
  },
  "before-fuzzing": {
    section: "notes",
    date: "07.2026",
    title: "What an Auditor Should Ask Before Fuzzing",
    desc: "Turning protocol assumptions into useful properties, invariants, and failure conditions before writing a single fuzz test.",
    tags: ["FUZZING", "EVM"],
    type: "NOTE",
    meta: "NOTE · FUZZING & TESTING",
    sub: "JUL 2026 · FUZZING, EVM",
    paragraphs: [
      "Random inputs only find bugs if your assertions check meaningful properties. A fuzzer that only checks that a call doesn't revert misses subtle accounting drift.",
      "Write down preconditions, actor boundaries, and post-condition invariants first so your harness tests protocol behavior rather than trivial happy paths."
    ]
  },
  "gas-vs-correctness": {
    section: "notes",
    date: "06.2026",
    title: "Gas Optimization Is Not the Same as Good Engineering",
    desc: "A short examination of optimization trade-offs and why security, correctness, and maintainability come first.",
    tags: ["EVM", "SOLIDITY"],
    type: "NOTE",
    meta: "NOTE · EVM & SOLIDITY",
    sub: "JUN 2026 · EVM, SOLIDITY",
    paragraphs: [
      "Shaving a few hundred gas at the cost of obscure bit-packing, fragile assembly, or hidden assumptions can make a codebase harder to audit and maintain.",
      "Optimize hot paths deliberately with clear tests and benchmarks—never trade away clarity or safety for micro-savings without a real bottleneck."
    ]
  },
  "defi-attack-surface": {
    section: "notes",
    date: "05.2026",
    title: "Mapping the Attack Surface of a DeFi Protocol",
    desc: "A structured approach to identifying privileged actors, external calls, accounting boundaries, and economic assumptions.",
    tags: ["DEFI", "FUZZING"],
    type: "NOTE",
    meta: "NOTE · DEFI & AUDITING",
    sub: "MAY 2026 · DEFI, FUZZING",
    paragraphs: [
      "A clean attack surface map separates privileged roles, external dependencies (oracles, bridges, callbacks), token quirks, and value-flow paths.",
      "Mapping these boundaries early gives you a clear checklist before diving deep into line-by-line review."
    ]
  },
  "vla-arch": {
    section: "research",
    date: "2025",
    title: "Geometry-Aware VLA Architecture",
    desc: "Exploring how geometric and 3D contextual information can be integrated into vision-language-action architectures.",
    tags: ["VLA", "3D", "AI"],
    type: "RESEARCH",
    meta: "RESEARCH · 2025",
    sub: "2025 · VLA, 3D, AI",
    paragraphs: [
      "Notes on incorporating spatial geometry and 3D scene structure into vision-language-action models so perception and action stay grounded in physical space."
    ]
  },
  "sec-verification": {
    section: "research",
    date: "2025",
    title: "Security, Decentralization & Verification",
    desc: "Notes connecting blockchain architecture, verifiable computation, decentralized storage, and practical security engineering.",
    tags: ["BLOCKCHAIN", "ZKP"],
    type: "RESEARCH",
    meta: "RESEARCH · 2025",
    sub: "2025 · BLOCKCHAIN, ZKP",
    paragraphs: [
      "Exploring how cryptographic proofs, verifiable execution, and decentralized infrastructure fit together when building systems that minimize trust assumptions."
    ]
  }
};
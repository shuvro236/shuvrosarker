document.addEventListener("DOMContentLoaded", () => {
    const PROJECT_ORDER = [
        "smartagrochain",
        "deepshield",
        "addomics-pipeline",
        "evm-security-lab"
    ];

    const PROJECTS_DATA = {
        smartagrochain: {
            slugLabel: "SMARTAGROCHAIN",
            kicker: "SUPPLY CHAIN · SMART CONTRACTS",
            title: "SmartAgroChain",
            subtitle:
                "Decentralized agricultural supply chain marketplace enabling direct farmer-to-retailer trading, transparent bidding, smart contract escrow, and automated settlement.",
            specs: [
                { label: "ROLE", value: "Lead Protocol Architect" },
                { label: "TIMELINE", value: "2023 — 2024" },
                { label: "PUBLICATION", value: "IEEE BuildSEC 2024" },
                { label: "BENCHMARK", value: "+40% Throughput" }
            ],
            diagramTitle: "SMARTAGROCHAIN · ESCROW & SETTLEMENT PIPELINE",
            diagramBadge: "EVM STATE MACHINE",
            flow: [
                {
                    step: "STEP 01",
                    title: "Produce Listing",
                    desc: "Farmers publish batch metadata, harvest origin, and reserve pricing on-chain."
                },
                {
                    step: "STEP 02",
                    title: "Competitive Bidding",
                    desc: "Verified retailers submit transparent bids within bounded auction windows."
                },
                {
                    step: "STEP 03",
                    title: "Escrow Lock",
                    desc: "Winning bid funds lock deterministically in smart contract escrow."
                },
                {
                    step: "STEP 04",
                    title: "Delivery & Release",
                    desc: "Checkpoint confirmation triggers automated settlement to the producer."
                }
            ],
            caption: "Figure 1 — End-to-end decentralized bidding, escrow locking, and settlement lifecycle.",
            problemHeading: "Eliminating Opaque Supply Chain Intermediaries",
            overview:
                "Traditional agricultural supply chains rely on multi-tier middlemen that compress farmer margins, delay settlement, and obscure produce provenance. SmartAgroChain replaces manual brokerage with deterministic smart contracts that enforce open price discovery and trust-minimized escrow.",
            architecture: [
                "Modular Solidity contracts separate produce registry state, auction bidding logic, and escrow custody to minimize attack surface.",
                "State-machine guards enforce strict lifecycle transitions (Listed → Bidding → Escrowed → Settled) to prevent premature withdrawals or double settlement.",
                "Gas-conscious storage packing reduces per-bid and batch-update execution overhead across high-frequency trading cycles."
            ],
            outcomes: [
                "Improved transaction throughput by 40% compared to baseline multi-step settlement workflows.",
                "Eliminated manual escrow reconciliation through automated on-chain fund release.",
                "Peer-reviewed and published in the IEEE BuildSEC 2024 proceedings."
            ],
            stackChips: ["Solidity", "Ethereum", "Smart Contracts", "Escrow", "Web3.js", "IPFS"],
            securityChips: ["State Machine Guards", "Reentrancy Protection", "Access Control", "Gas Optimization"],
            links: [
                {
                    label: "IEEE BUILDSEC DOI ↗",
                    href: "https://doi.org/10.1109/BuildSEC64048.2024.00015"
                },
                {
                    label: "DISCUSS ARCHITECTURE",
                    href: "index.html#contact"
                }
            ],
            pillars: [
                {
                    num: "01",
                    title: "Deterministic Escrow",
                    desc: "Funds remain locked until verifiable delivery checkpoints satisfy contract invariants."
                },
                {
                    num: "02",
                    title: "Transparent Price Discovery",
                    desc: "On-chain bidding logs remove asymmetric pricing between farmers and wholesale buyers."
                },
                {
                    num: "03",
                    title: "Throughput Optimization",
                    desc: "Streamlined contract state writes cut settlement latency and gas consumption by 40%."
                },
                {
                    num: "04",
                    title: "Audit-Ready Modularity",
                    desc: "Isolated custody and auction modules simplify invariant verification and unit testing."
                }
            ]
        },

        deepshield: {
            slugLabel: "DEEPSHIELD",
            kicker: "MEDIA AUTHENTICATION · WEB3 SECURITY",
            title: "DeepShield",
            subtitle:
                "Decentralized defense against election deepfakes combining Polygon smart contracts, Zero-Knowledge Proofs, Trusted Execution Environments, and IPFS.",
            specs: [
                { label: "ROLE", value: "System & Security Designer" },
                { label: "TIMELINE", value: "2024 — 2025" },
                { label: "NETWORK", value: "Polygon + IPFS" },
                { label: "CRYPTOGRAPHY", value: "ZKP + TEE Attestation" }
            ],
            diagramTitle: "DEEPSHIELD · PROVENANCE VERIFICATION PIPELINE",
            diagramBadge: "ZKP + TEE + POLYGON",
            flow: [
                {
                    step: "STEP 01",
                    title: "Capture & TEE Sign",
                    desc: "Media origin metadata is signed inside a Trusted Execution Environment at capture."
                },
                {
                    step: "STEP 02",
                    title: "IPFS Pinning",
                    desc: "Content-addressed media payloads are pinned to IPFS, generating immutable CIDs."
                },
                {
                    step: "STEP 03",
                    title: "ZKP Proof Generation",
                    desc: "Zero-knowledge circuits prove authenticity without exposing sensitive source data."
                },
                {
                    step: "STEP 04",
                    title: "Polygon Registry",
                    desc: "Smart contracts verify proofs and anchor tamper-evident provenance records."
                }
            ],
            caption: "Figure 1 — Hardware-attested capture, IPFS content addressing, and zero-knowledge on-chain verification.",
            problemHeading: "Verifying Election Media Without Centralized Gatekeepers",
            overview:
                "Synthetic media and deepfakes threaten public trust during high-stakes elections, while centralized verification registries introduce single points of censorship and manipulation. DeepShield anchors cryptographic media provenance on Polygon while preserving source privacy.",
            architecture: [
                "Trusted Execution Environments (TEEs) bind capture-time hardware attestations to raw media fingerprints before distribution.",
                "Zero-Knowledge Proofs enable verifiers to validate origin credentials without leaking sensitive journalist or whistleblower metadata.",
                "IPFS stores high-bandwidth media files off-chain while Polygon contracts store compact cryptographic commitments and verification states."
            ],
            outcomes: [
                "End-to-end tamper detection across media storage, distribution, and public verification.",
                "Low-cost on-chain verification via Polygon paired with decentralized IPFS availability.",
                "Comprehensive threat modeling covering replay attacks, metadata spoofing, and CID substitution."
            ],
            stackChips: ["Polygon", "Solidity", "Zero-Knowledge Proofs", "TEE", "IPFS", "Ethers.js"],
            securityChips: ["Threat Modeling", "Replay Resistance", "Privacy-Preserving Proofs", "Content Addressing"],
            links: [
                {
                    label: "REQUEST TECHNICAL BRIEF",
                    href: "index.html#contact"
                },
                {
                    label: "VIEW SECURITY CAPABILITIES",
                    href: "index.html#engineering"
                }
            ],
            pillars: [
                {
                    num: "01",
                    title: "Hardware-Rooted Origin",
                    desc: "TEE signatures establish authenticity at the moment of media capture."
                },
                {
                    num: "02",
                    title: "Zero-Knowledge Privacy",
                    desc: "Proof verification confirms publisher validity without exposing underlying secrets."
                },
                {
                    num: "03",
                    title: "Decentralized Storage",
                    desc: "IPFS content identifiers guarantee any bit-level media alteration invalidates its hash."
                },
                {
                    num: "04",
                    title: "Censorship-Resistant Ledger",
                    desc: "Polygon smart contracts provide public, immutable auditability during election cycles."
                }
            ]
        },

        "addomics-pipeline": {
            slugLabel: "ADDOMICS",
            kicker: "COMPUTATIONAL RESEARCH · DEEP LEARNING",
            title: "ADDomics Multiomics Fusion",
            subtitle:
                "Autoencoder and deep neural network architecture for integrating high-dimensional multiomics profiles in Alzheimer's disease research.",
            specs: [
                { label: "ROLE", value: "Co-Author & ML Researcher" },
                { label: "TIMELINE", value: "2025" },
                { label: "PUBLICATION", value: "IEEE TENSYMP 2025" },
                { label: "ARCHITECTURE", value: "Autoencoder + DNN" }
            ],
            diagramTitle: "ADDOMICS · LATENT MULTIOMICS FUSION PIPELINE",
            diagramBadge: "DEEP NEURAL FUSION",
            flow: [
                {
                    step: "STEP 01",
                    title: "Omics Preprocessing",
                    desc: "Normalization and variance filtering across heterogeneous biological modalities."
                },
                {
                    step: "STEP 02",
                    title: "Autoencoder Compression",
                    desc: "Modality-specific encoders learn compact, noise-reduced latent representations."
                },
                {
                    step: "STEP 03",
                    title: "Cross-Modal Fusion",
                    desc: "Latent embeddings are concatenated into a unified multiomics feature vector."
                },
                {
                    step: "STEP 04",
                    title: "DNN Classification",
                    desc: "Deep neural classifier evaluates disease signatures across fused representations."
                }
            ],
            caption: "Figure 1 — Dimensionality reduction via autoencoders followed by joint neural classification.",
            problemHeading: "Integrating High-Dimensional Biological Modalities",
            overview:
                "Multiomics datasets suffer from extreme dimensionality, small sample sizes, and cross-modality noise that degrade standard classifiers. ADDomics uses dedicated autoencoder bottlenecks to extract salient biological representations prior to deep neural fusion.",
            architecture: [
                "Independent autoencoder networks compress each omics layer to prevent high-dimensional modalities from dominating gradient updates.",
                "Regularized latent spaces preserve cross-feature correlations while filtering technical noise.",
                "End-to-end validation benchmarks fused representations against single-omics baselines."
            ],
            outcomes: [
                "Published peer-reviewed findings in IEEE TENSYMP 2025.",
                "Demonstrated stronger representation stability than unregularized feature concatenation.",
                "Modular training pipeline adaptable to additional clinical or molecular modalities."
            ],
            stackChips: ["Python", "Deep Neural Networks", "Autoencoders", "Multiomics", "Data Fusion"],
            securityChips: ["Reproducible Pipelines", "Cross-Validation", "Dimensionality Reduction"],
            links: [
                {
                    label: "IEEE TENSYMP DOI ↗",
                    href: "https://doi.org/10.1109/TENSYMP63728.2025.11144973"
                },
                {
                    label: "ALL PUBLICATIONS",
                    href: "index.html#research"
                }
            ],
            pillars: [
                {
                    num: "01",
                    title: "Latent Compression",
                    desc: "Autoencoder bottlenecks distill thousands of noisy features into compact embeddings."
                },
                {
                    num: "02",
                    title: "Balanced Modality Fusion",
                    desc: "Aligned embedding dimensions prevent single-modality dominance during training."
                },
                {
                    num: "03",
                    title: "Rigorous Benchmarking",
                    desc: "Evaluated across stratified splits to verify generalization on unseen cohorts."
                },
                {
                    num: "04",
                    title: "Peer-Reviewed Output",
                    desc: "Validated and published in the IEEE TENSYMP 2025 conference proceedings."
                }
            ]
        },

        "evm-security-lab": {
            slugLabel: "EVM SECURITY LAB",
            kicker: "SMART CONTRACT AUDITING · EVM INTERNALS",
            title: "EVM & Smart Contract Security Lab",
            subtitle:
                "Structured auditing, stateful invariant fuzzing, and low-level EVM bytecode analysis environment for DeFi and smart contract protocols.",
            specs: [
                { label: "FOCUS", value: "Smart Contract Auditing" },
                { label: "TOOLCHAIN", value: "Foundry · Yul · EVM" },
                { label: "METHODOLOGY", value: "Invariant & Fuzz Testing" },
                { label: "TARGET", value: "DeFi & Protocol Logic" }
            ],
            diagramTitle: "AUDIT & VERIFICATION METHODOLOGY",
            diagramBadge: "FOUNDRY + EVM OPCODES",
            flow: [
                {
                    step: "STEP 01",
                    title: "Threat Modeling",
                    desc: "Map trust boundaries, privilege roles, external calls, and accounting invariants."
                },
                {
                    step: "STEP 02",
                    title: "Stateful Fuzzing",
                    desc: "Run randomized multi-actor call sequences in Foundry to break protocol invariants."
                },
                {
                    step: "STEP 03",
                    title: "Bytecode & Storage Audit",
                    desc: "Inspect storage slots, calldata layout, and Yul/opcode execution paths."
                },
                {
                    step: "STEP 04",
                    title: "Remediation & Gas Diff",
                    desc: "Verify fixes with regression tests and gas snapshot comparisons."
                }
            ],
            caption: "Figure 1 — Adversarial invariant testing and low-level EVM inspection workflow.",
            problemHeading: "Uncovering Edge-Case Protocol Vulnerabilities Before Mainnet",
            overview:
                "Unit tests verify expected happy paths, but real-world DeFi exploits emerge from unexpected state sequences, rounding errors, and low-level EVM assumptions. This lab systematizes invariant reasoning, stateful fuzzing, and bytecode-level inspection.",
            architecture: [
                "Foundry invariant suites exercise randomized actor interactions across liquidity, collateral, and reward accounting states.",
                "Storage-slot and opcode-level checks verify proxy upgrade safety, delegatecall context preservation, and assembly bounds.",
                "Gas profiling tracks hot execution paths to balance defensive checks with minimal transaction overhead."
            ],
            outcomes: [
                "Reusable Foundry harness templates for rapid invariant and fuzzing setup.",
                "Deep operational fluency across EVM opcodes, Yul inline assembly, and memory/storage layout.",
                "Structured audit checklists covering reentrancy, oracle manipulation, and access control."
            ],
            stackChips: ["Solidity", "Foundry", "Yul", "EVM Opcodes", "OpenZeppelin", "Anvil"],
            securityChips: ["Invariant Testing", "Stateful Fuzzing", "Threat Modeling", "Bytecode Analysis"],
            links: [
                {
                    label: "ENGINEERING CAPABILITIES",
                    href: "index.html#engineering"
                },
                {
                    label: "CONTACT FOR AUDITS",
                    href: "index.html#contact"
                }
            ],
            pillars: [
                {
                    num: "01",
                    title: "Invariant Reasoning",
                    desc: "Formalize solvency and accounting rules that must hold under every call sequence."
                },
                {
                    num: "02",
                    title: "Adversarial Fuzzing",
                    desc: "Stress-test state transitions using Foundry's stateful fuzzer and custom handlers."
                },
                {
                    num: "03",
                    title: "Low-Level EVM Fluency",
                    desc: "Trace calldata, memory expansion, and storage slot collisions directly at the opcode level."
                },
                {
                    num: "04",
                    title: "Actionable Reporting",
                    desc: "Pair reproducible proof-of-concept exploits with minimal-diff remediations."
                }
            ]
        }
    };

    const params = new URLSearchParams(window.location.search);
    const rawId = (params.get("id") || "smartagrochain").toLowerCase();
    const id = PROJECTS_DATA[rawId] ? rawId : "smartagrochain";
    const data = PROJECTS_DATA[id];

    document.title = `${data.title} — Case Study · Shuvro Sarker`;
    document.getElementById("csSlugLabel").textContent = data.slugLabel;
    document.getElementById("csKicker").textContent = data.kicker;
    document.getElementById("csTitle").textContent = data.title;
    document.getElementById("csSubtitle").textContent = data.subtitle;

    // Spec strip
    const specsEl = document.getElementById("csSpecs");
    specsEl.innerHTML = "";
    data.specs.forEach((spec) => {
        const div = document.createElement("div");
        div.className = "cs-spec";
        div.innerHTML = `
            <div class="cs-spec-label">${spec.label}</div>
            <div class="cs-spec-value">${spec.value}</div>
        `;
        specsEl.appendChild(div);
    });

    // Flow diagram
    document.getElementById("csDiagramTitle").textContent = data.diagramTitle;
    document.getElementById("csDiagramBadge").textContent = data.diagramBadge;
    document.getElementById("csCaption").textContent = data.caption;

    const flowEl = document.getElementById("csFlow");
    flowEl.innerHTML = "";
    data.flow.forEach((node) => {
        const div = document.createElement("div");
        div.className = "cs-node";
        div.innerHTML = `
            <div class="cs-node-step">${node.step}</div>
            <div class="cs-node-title">${node.title}</div>
            <div class="cs-node-desc">${node.desc}</div>
        `;
        flowEl.appendChild(div);
    });

    // Dossier narrative
    document.getElementById("csProblemHeading").textContent = data.problemHeading;
    document.getElementById("csOverview").textContent = data.overview;

    const archEl = document.getElementById("csArchitecture");
    archEl.innerHTML = "";
    data.architecture.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        archEl.appendChild(li);
    });

    const outcomesEl = document.getElementById("csOutcomes");
    outcomesEl.innerHTML = "";
    data.outcomes.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        outcomesEl.appendChild(li);
    });

    // Sticky sidebar chips & links
    const chipsEl = document.getElementById("csChips");
    chipsEl.innerHTML = "";
    data.stackChips.forEach((chip) => {
        const span = document.createElement("span");
        span.className = "cs-chip";
        span.textContent = chip;
        chipsEl.appendChild(span);
    });

    const secChipsEl = document.getElementById("csSecurityChips");
    secChipsEl.innerHTML = "";
    data.securityChips.forEach((chip) => {
        const span = document.createElement("span");
        span.className = "cs-chip";
        span.textContent = chip;
        secChipsEl.appendChild(span);
    });

    const linksEl = document.getElementById("csLinks");
    linksEl.innerHTML = "";
    data.links.forEach((link) => {
        const a = document.createElement("a");
        a.className = "cs-action-link";
        a.href = link.href;
        a.innerHTML = `<span>${link.label}</span><span>→</span>`;
        if (link.href.startsWith("http")) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
        }
        linksEl.appendChild(a);
    });

    // Engineering pillars matrix
    const pillarsEl = document.getElementById("csPillars");
    pillarsEl.innerHTML = "";
    data.pillars.forEach((pillar) => {
        const article = document.createElement("article");
        article.className = "engineering-item";
        article.innerHTML = `
            <div class="engineering-number">${pillar.num}</div>
            <h3>${pillar.title}</h3>
            <p>${pillar.desc}</p>
        `;
        pillarsEl.appendChild(article);
    });

    // Previous / Next pagination
    const currentIndex = PROJECT_ORDER.indexOf(id);
    const prevId = PROJECT_ORDER[(currentIndex - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length];
    const nextId = PROJECT_ORDER[(currentIndex + 1) % PROJECT_ORDER.length];

    const prevLink = document.getElementById("csPrevLink");
    const nextLink = document.getElementById("csNextLink");

    prevLink.href = `project.html?id=${prevId}`;
    document.getElementById("csPrevName").textContent = PROJECTS_DATA[prevId].title;

    nextLink.href = `project.html?id=${nextId}`;
    document.getElementById("csNextName").textContent = PROJECTS_DATA[nextId].title;
});
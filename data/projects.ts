export type Tag = "Cryptography" | "Blockchain" | "AI/ML" | "Web";
export interface Project {
  slug: string; title: string; period: string; summary: string; tags: Tag[]; stack: string[];
  architecture: string; security: string[]; challenges: string; outcomes: string; repo?: string;
}
export const projects: Project[] = [
  { slug: "eshakkhor", title: "eShakkhor — Post-Quantum Document Verification Platform", period: "2025–2026",
    summary: "Four-role document signing platform secured with ML-DSA-65 and ML-KEM-768.",
    tags: ["Cryptography", "Web"], stack: ["Node.js", "liboqs-js (WebAssembly)", "PostgreSQL", "Redis", "Docker"],
    architecture: "Node.js service using liboqs compiled to WebAssembly for post-quantum primitives, PostgreSQL for records, Redis for sessions and rate limiting, all containerised with Docker. Documents move through four roles, each signing with ML-DSA-65.",
    security: ["ML-DSA-65 signatures and ML-KEM-768 key encapsulation", "AES-256-GCM encryption", "SHA3-512 hash-chained audit logs", "Steganographic watermarking", "Found and patched an IDOR vulnerability"],
    challenges: "Running liboqs in WebAssembly inside Node.js while keeping signing latency practical, and designing an audit log that is tamper-evident across roles.",
    outcomes: "A working multi-role verification platform and the foundation of a filed patent application.", repo: "https://github.com/Hozayfa740/eShakkhor" },
  { slug: "medauth", title: "MedAuth — Medicine & Product Authentication", period: "2025",
    summary: "Hybrid post-quantum and classical dual-signature authentication for medicines.",
    tags: ["Cryptography", "Blockchain", "Web"], stack: ["Flask", "MySQL", "Web3.py", "liboqs (ML-DSA-44)", "ECDSA", "Fernet"],
    architecture: "Flask backend with MySQL; each product record carries an ML-DSA-44 and an ECDSA signature, and records are synced to a blockchain through Web3.py.",
    security: ["Dual signatures: ML-DSA-44 + ECDSA", "Fernet symmetric encryption", "LSB steganography", "Blockchain-synced records"],
    challenges: "Combining two signature schemes so verification fails if either is invalid, while keeping records consistent with the chain.",
    outcomes: "A hybrid scheme resilient to both classical and quantum adversaries.", repo: "https://github.com/Hozayfa740/medicine-authentication-system" },
  { slug: "verichert", title: "VeriChert / BlockCert — Blockchain Certificate Verification", period: "2024–2025",
    summary: "Certificate verification on Ethereum with Merkle-root anchoring to cut gas cost.",
    tags: ["Blockchain", "Cryptography"], stack: ["Solidity", "IPFS", "Merkle tree", "ECDSA", "OpenZeppelin AccessControl"],
    architecture: "Certificates are stored on IPFS; only a Merkle root is anchored on-chain, and individual certificates are verified with Merkle proofs.",
    security: ["OpenZeppelin AccessControl roles", "ECDSA signatures", "Merkle proofs for integrity"],
    challenges: "Reducing gas usage while keeping every certificate independently verifiable.",
    outcomes: "Lower gas cost through Merkle-root anchoring.", repo: "https://github.com/Hozayfa740/VeriChert" },
  { slug: "smart-attendance", title: "Smart Attendance System", period: "",
    summary: "CNN-based face recognition attendance system with 94% validation accuracy.",
    tags: ["AI/ML"], stack: ["CNN", "Python"],
    architecture: "A convolutional neural network classifies faces captured from a camera feed and records attendance.",
    security: ["Biometric identification replaces manual roll calls"],
    challenges: "Generalising across lighting and pose variation.", outcomes: "94% validation accuracy." },
];

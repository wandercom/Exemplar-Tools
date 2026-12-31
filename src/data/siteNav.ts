const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix an internal path with the build's base path (GitHub Pages uses one). */
export const path = (to: string) => `${base}${to}`;

/** The hub every tool belongs to. */
export const CENTAUR = "https://centaur.tools/";

export const PROJECTS = [
  { id: "pact", name: "Pact", to: "/pact/", line: "Contracts and tests before code." },
  { id: "byoa", name: "BYOA", to: "/byoa/", line: "Serve your customer's agent. Skip building your own." },
  { id: "simulacrum", name: "Simulacrum", to: "/simulacrum/", line: "Pressure-test a decision before you make it." },
  { id: "reeve", name: "Reeve", to: "/reeve/", line: "Run a small service business by talking to it." },
  { id: "ascend", name: "Ascend", to: "/ascend/", line: "Lead engineers with evidence, and know what's missing." },
] as const;

export const SISTER_SITES = [
  { name: "Centaur", host: "centaur.tools", href: CENTAUR, line: "How people and agents build software together" },
  { name: "Kindex", host: "kindex.tools", href: "https://kindex.tools/", line: "Memory for you, your code and your company" },
  { name: "Signet", host: "signet.tools", href: "https://signet.tools/", line: "Identity, permission and proof for agents" },
  { name: "Wander Labs", host: "labs.wander.com", href: "https://labs.wander.com/", line: "The research and engineering behind all of it" },
] as const;

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

/** Secciones obligatorias de cada AGENT.md (ver ADR-004). */
export const REQUIRED_SECTIONS = [
  "Rol",
  "Responsabilidades",
  "Entradas",
  "Salidas",
  "Herramientas permitidas",
  "Límites (lo que NO hace)",
] as const;

export type SectionName = (typeof REQUIRED_SECTIONS)[number];

export interface AgentDefinition {
  /** Nombre de la carpeta en agents/, por ejemplo "team-leader". */
  id: string;
  /** Título del AGENT.md, por ejemplo "Team leader". */
  name: string;
  sections: Record<SectionName, string>;
  /** Texto completo del AGENT.md, para usarlo como prompt de sistema. */
  raw: string;
}

/** Parsea un AGENT.md: un título `#` y secciones `##`. */
export function parseAgent(id: string, markdown: string): AgentDefinition {
  const title = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (!title) throw new Error(`agents/${id}/AGENT.md: falta el título "# ..."`);

  const found = new Map<string, string>();
  const parts = markdown.split(/^##\s+/m).slice(1);
  for (const part of parts) {
    const newline = part.indexOf("\n");
    const heading = (newline === -1 ? part : part.slice(0, newline)).trim();
    const body = newline === -1 ? "" : part.slice(newline + 1).trim();
    found.set(heading, body);
  }

  const missing = REQUIRED_SECTIONS.filter((s) => !found.get(s));
  if (missing.length > 0) {
    throw new Error(`agents/${id}/AGENT.md: faltan secciones o están vacías: ${missing.join(", ")}`);
  }

  const sections = Object.fromEntries(
    REQUIRED_SECTIONS.map((s) => [s, found.get(s) as string]),
  ) as Record<SectionName, string>;

  return { id, name: title, sections, raw: markdown };
}

/** Carga todas las definiciones de agents/<id>/AGENT.md. */
export async function loadAgents(agentsDir: string): Promise<Map<string, AgentDefinition>> {
  const entries = await readdir(agentsDir, { withFileTypes: true });
  const agents = new Map<string, AgentDefinition>();
  for (const entry of entries.filter((e) => e.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
    const file = path.join(agentsDir, entry.name, "AGENT.md");
    const markdown = await readFile(file, "utf8");
    agents.set(entry.name, parseAgent(entry.name, markdown));
  }
  return agents;
}

import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadAgents } from "./agents.js";
import { FLOW, missingAgents } from "./flow.js";
import { DryRunRunner } from "./runner.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

async function main(): Promise<void> {
  const agents = await loadAgents(path.join(repoRoot, "agents"));

  console.log(`Agentes cargados (${agents.size}):`);
  for (const a of agents.values()) {
    const rol = a.sections.Rol.split("\n")[0];
    console.log(`  - ${a.id.padEnd(13)} ${a.name}: ${rol}`);
  }

  const missing = missingAgents(FLOW, new Set(agents.keys()));
  if (missing.length > 0) {
    throw new Error(`El flujo usa agentes sin definición: ${missing.join(", ")}`);
  }

  console.log("\nFlujo:");
  for (const step of FLOW) {
    const who = step.actors
      .map((a) => (a.kind === "human" ? "Humano" : agents.get(a.id)!.name))
      .join(step.parallel ? " ∥ " : " → ");
    const gate = step.humanGate ? "  🔒 aprobación humana requerida" : "";
    console.log(`  ${step.number}. ${step.title}\n     [${who}]${gate}`);
  }

  // Demostración del runner simulado (sin llamadas a modelos).
  const runner = new DryRunRunner();
  const result = await runner.run(agents.get("analista")!, {
    projectRepo: "<ruta-al-repo-del-proyecto>",
    projectDocs: path.join(repoRoot, "proyectos", "<proyecto>"),
    instructions: "Redactar la especificación a partir del brief",
  });
  console.log(`\nEjemplo de ejecución: ${result.summary}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});

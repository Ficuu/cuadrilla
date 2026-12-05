import type { AgentDefinition } from "./agents.js";

export interface AgentTask {
  /** Ruta al repositorio del cliente: solo código, pruebas y configuración (ADR-001, ADR-007). */
  projectRepo: string;
  /** Ruta a `proyectos/<proyecto>/` de este repo: documentación de trabajo del proyecto (ADR-007). */
  projectDocs: string;
  instructions: string;
}

export interface AgentResult {
  agentId: string;
  summary: string;
}

/**
 * Ejecuta una tarea con un agente. La implementación real usará
 * Claude Agent SDK con el AGENT.md como prompt de sistema y las
 * herramientas permitidas del agente (ver ADR-003).
 */
export interface AgentRunner {
  run(agent: AgentDefinition, task: AgentTask): Promise<AgentResult>;
}

/** Runner simulado: no llama a ningún modelo. */
export class DryRunRunner implements AgentRunner {
  async run(agent: AgentDefinition, task: AgentTask): Promise<AgentResult> {
    return {
      agentId: agent.id,
      summary: `[simulado] ${agent.name} recibiría: "${task.instructions}" en ${task.projectRepo} (documentación en ${task.projectDocs})`,
    };
  }
}

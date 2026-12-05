import type { AgentDefinition } from "./agents.js";

export interface AgentTask {
  /** Ruta al repositorio del proyecto del cliente (ver ADR-001). */
  projectRepo: string;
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
      summary: `[simulado] ${agent.name} recibiría: "${task.instructions}" en ${task.projectRepo}`,
    };
  }
}

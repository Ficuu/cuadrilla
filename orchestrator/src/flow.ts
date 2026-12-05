/** Flujo de trabajo de la cuadrilla. Debe coincidir con docs/flujo.md. */

export type Actor = { kind: "agent"; id: string } | { kind: "human" };

export interface FlowStep {
  number: number;
  title: string;
  /** Actores del paso. `parallel` indica que trabajan en simultáneo. */
  actors: Actor[];
  parallel?: boolean;
  /** Punto de control humano: el flujo no avanza sin aprobación explícita. */
  humanGate?: boolean;
}

const agent = (id: string): Actor => ({ kind: "agent", id });
const human: Actor = { kind: "human" };

export const FLOW: FlowStep[] = [
  { number: 1, title: "Analista produce la especificación en borrador", actors: [agent("analista")] },
  { number: 2, title: "Humano aprueba la especificación", actors: [human], humanGate: true },
  { number: 3, title: "Team leader crea el plan y reparte tareas", actors: [agent("team-leader")] },
  {
    number: 4,
    title: "Diseño define el sistema visual; backend y frontend trabajan en paralelo",
    actors: [agent("diseno"), agent("backend"), agent("frontend")],
    parallel: true,
  },
  { number: 5, title: "Tester escribe y ejecuta pruebas; QA valida contra los criterios", actors: [agent("tester"), agent("qa")] },
  { number: 6, title: "Seguridad audita", actors: [agent("seguridad")] },
  { number: 7, title: "Documentador genera la documentación", actors: [agent("documentador")] },
  { number: 8, title: "DevOps despliega a staging", actors: [agent("devops")] },
  { number: 9, title: "Humano aprueba la entrega a producción", actors: [human], humanGate: true },
];

/** Devuelve los ids de agentes que el flujo usa pero no están definidos. */
export function missingAgents(flow: FlowStep[], known: Set<string>): string[] {
  const used = flow.flatMap((s) => s.actors).flatMap((a) => (a.kind === "agent" ? [a.id] : []));
  return [...new Set(used)].filter((id) => !known.has(id));
}

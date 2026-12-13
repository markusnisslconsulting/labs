/** A small in-memory service. A deployed service also needs authentication and storage. */
export const teamIds = [
  "general-support",
  "billing",
  "technical-support",
] as const;
export type Team = (typeof teamIds)[number];
export const cases = {
  "T-104": "billing",
  "T-105": "technical-support",
} as const;
export type TicketId = keyof typeof cases;
export type Ticket = { ticketId: TicketId; teamId: Team };
export type Decision =
  | { kind: "saved"; ticket: Ticket }
  | { kind: "discarded" }
  | { kind: "refused" };
export function createTicketService(id: TicketId = "T-104") {
  let ticket: Ticket = { ticketId: id, teamId: "general-support" };
  return {
    read: () => ({ ...ticket }),
    save(ticketId: unknown, teamId: unknown, refuse = false): Decision {
      if (
        ticketId !== ticket.ticketId ||
        !teamIds.includes(teamId as Team) ||
        refuse
      )
        return { kind: "refused" };
      ticket = { ...ticket, teamId: teamId as Team };
      return { kind: "saved", ticket: { ...ticket } };
    },
  };
}

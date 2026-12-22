import { createContext, useContext } from "react";
import type { Team } from "./ticket";
export const english = {
  intro:
    "Two listeners need help. Which team would you pick for each? Compare your choice with the assistant’s, then try changing its decision in A2UI.",
  yourRequest: "Ask the assistant",
  customer: "Mia Berger",
  message:
    "I can see two payments for Music Plus a minute apart. Could you check which one went through?",
  playback: {
    customer: "Leo Klein",
    message:
      "Every time I play Night Train, the sound drops out in the same spot. Is it my headphones or the track?",
    ticketTitle: "The music cuts out",
    track: "Night Train",
    duration: "0:06",
    reported: "Play report",
    original: "Play original",
    stop: "Stop",
    gapWaveform: "Audio drops out just before three seconds",
    fullWaveform: "Continuous audio",
    listen: "Can you hear where the music cuts out?",
    noAudio: "Audio is unavailable. Compare the gaps in the waveforms.",
    explanation:
      "The original plays cleanly, but the reported clip has a gap. Technical Support can investigate playback.",
  },
  tickets: "Choose a ticket",
  received: (id: string) => `Ticket ${id} · 12 May`,
  product: "Music Plus",
  plan: "Monthly plan",
  charge: (time: string) => `12 May · ${time}`,
  price: "€9.99",
  guess: "Who would you send this to?",
  guessLabel: "Your prediction",
  sameGuess: "You and the assistant picked the same team.",
  otherGuess: (team: string) =>
    `You picked ${team}. Try A2UI to choose your own team.`,
  messageCount: (count: number) =>
    count === 1 ? "1 message" : count + " messages",
  modes: "Protocol example",
  fixed: "AG-UI · fixed card",
  a2ui: "A2UI · editable form",
  fixedIntro:
    "Guess a team, then send the ticket. AG-UI streams the assistant’s suggestion into a review card built by the app.",
  a2uiIntro:
    "A2UI sends the form itself as JSON. Pick another team or edit the message to change the controls.",
  request:
    "Which team should handle this? Show me your suggestion before saving.",
  chooseRequest:
    "Help me route this ticket. Let me choose the team before saving.",
  run: "Send request",
  preparing: "Receiving messages…",
  reset: "Reset example",
  requestLabel: "Request",
  direct: "Suggest a team",
  choose: "Let me choose the team",
  conversation: "Assistant",
  ticket: "Ticket details",
  ticketTitle: "Charged twice for my subscription",
  savedTeam: "Saved team",
  current: "Current team",
  proposed: "Proposed team",
  reviewCard: "Review assignment",
  teamLabel: "Assign to",
  chooseTeam: "Choose a team",
  save: "Save assignment",
  discard: "Discard",
  saving: "Saving…",
  pending: "Review the assignment before saving.",
  explanation:
    "This ticket is about a duplicate charge. I propose assigning it to Billing for review.",
  chooseExplanation:
    "Choose the team that should review this ticket, then save the assignment.",
  start: "Send the request to see the response and review controls.",
  saved: (team: string) => `Saved: this ticket is assigned to ${team}.`,
  discarded: "The proposal was discarded. The saved team is unchanged.",
  refused: "The service refused the assignment. The saved team is unchanged.",
  failNext: "Have the service refuse this save",
  reading: "Reading the ticket",
  toolDescription:
    "Show the ticket assignment for review and return the user's decision and the service outcome.",
  contextDescription: "The support ticket currently open in the application",
  inspect: "Inspect the exchange",
  inspectIntro:
    "Each entry shows an actual message consumed or produced by this simulation. Open an entry to inspect its JSON.",
  client: "Client → agent",
  server: "Agent → client",
  a2uiServer: "Server → renderer",
  a2uiClient: "Renderer → server",
  localEdit: "Local data binding",
  service: "Ticket service result",
  runRequest: "Run request",
  inputRequest: "Application request",
  action: "User action",
  dataModel: "Surface data model",
  editor: "Change the A2UI message",
  editorHelp:
    "Edit this updateComponents message and apply it to the active surface. Try changing a Text label or the order of children in a Column. The renderer uses your JSON directly.",
  messageLabel: "A2UI message JSON",
  apply: "Apply message",
  applied: "Message applied to the surface.",
  invalid:
    "The message could not be applied. Use valid JSON and the supported catalog shapes; the existing surface has been kept.",
  catalog: "View the six-component catalog",
  noSurface: "Send a request to create the surface.",
  local:
    "The assistant follows a local script. Switching tickets or tabs resets the example.",
  teams: {
    "general-support": "General Support",
    billing: "Billing",
    "technical-support": "Technical Support",
  } satisfies Record<Team, string>,
};
export type Strings = typeof english;
export const ChatLabStrings = createContext(english);
export const useStrings = () => useContext(ChatLabStrings);

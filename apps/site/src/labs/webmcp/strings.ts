import { createContext, useContext } from "react";
const english = {
  intro:
    "Can you trigger the reorder alert without selling a single bag? Set it by hand, then try the same action as an agent.",
  registration: "Explore how the browser finds the tool",
  formTitle: "Set the alert yourself",
  callTitle: "Try the agent’s side",
  productId: "SKU 4711",
  panel: "1 · Form",
  product: "Filter coffee · 500 g",
  current: "Current reorder point",
  sku: "SKU",
  threshold: "Reorder point, in units",
  save: "Save",
  reset: "Reset example",
  mode: "How the page declares its tool",
  modes: [
    { value: "javascript", label: "JavaScript registration" },
    { value: "form", label: "HTML form: fill, then wait for Save" },
    { value: "autosubmit", label: "HTML form: fill and submit" },
  ],
  registered: "set_reorder_point is registered.",
  absent: "WebMCP is unavailable. The form still works.",
  checking: "Checking registration…",
  removed: "Tool removed. The form still works.",
  failed: (reason: string) => `Registration failed: ${reason}`,
  remove: "Remove tool",
  restore: "Register tool again",
  callHeading: "2 · WebMCP",
  callIntro:
    "With WebMCP, an agent can call the same function as Save. This example calls it directly because the browser tool is inactive.",
  arguments: "Tool arguments (JSON)",
  direct: "Call setReorderPoint directly",
  invalid: "Enter a JSON object with sku and units.",
  inputTitle: "Input received",
  resultTitle: "Result returned",
  source: {
    form: "Form submission",
    tool: "WebMCP invocation",
    direct: "Direct function call",
  },
  valid: "Set the alert to 900 bags",
  match: "Match today’s stock",
  custom: "Custom JSON",
  preset: "Example request",
  edit: "Edit tool arguments",
  localRun: "Run local example",
  nativeHelp:
    "WebMCP lets an agent call the same function as Save. Try it here through your browser.",
  result: "Inspect the request and response",
  unknown: "Try a product that doesn’t exist",
  negative: "Try a negative threshold",
  simulate: "Simulate form fill",
  simulateSubmit: "Simulate fill and submit",
  simulationNote:
    "A local simulation fills the form without WebMCP. The direct call skips the form.",
  simulationInvalid:
    "Enter a text SKU and a non-negative whole number of units to fill the form.",
  run: "Call browser tool",
  waiting: "Waiting for Save",
  pending: "Review the filled form and select Save to finish the browser call.",
  local: "Local example",
  native: "Native WebMCP",
  missing:
    "The browser did not list this tool. Try JavaScript registration or use the direct call.",
  schema: "Inspect browser schema",
  preview: "Preview JavaScript schema",
  log: "Earlier calls",
  formNote:
    "In this mode the browser derives the tool from the labeled form fields. A call fills them and waits for Save; the submit handler then changes the value and returns the result.",
  autoNote:
    "In this mode the browser fills and submits the form as part of the call. The same submit handler changes the value and returns the result.",
  javascriptNote:
    "The browser invokes a registered callback, which calls setReorderPoint. Save calls that same function. Remove the tool to check that Save keeps working.",
  localNote:
    "Try 1,240. The alert turns on whenever stock is at or below your number. No order is placed.",
  brandLine: "Coffee",
  blend: "House Blend",
  inStock: "In stock",
  low: "Reorder now",
  healthy: "Stock healthy",
  history: "Stock · last 16 days",
  point: "Reorder point",
  alertOn:
    "The alert is on. Raise stock or lower the reorder point to clear it.",
  alertOff:
    "The dashed line is your reorder point. Drag stock down to the line to trigger the alert.",
  simulateStock: "Simulate today’s stock",
  notFound: "Product not found",
  notFoundHelp:
    "Only House Blend (4711) is in this shop. The reorder point stayed the same.",
  badPoint: "Invalid reorder point",
  badPointHelp:
    "Use a whole number of bags, zero or higher. The reorder point stayed the same.",
  atPoint:
    "Stock exactly matches the reorder point. That counts, so the alert is on.",
  belowPoint:
    "Stock is at or below the reorder point. The shop needs more coffee.",
  abovePoint: (bags: number) =>
    `Stock is above the reorder point. The shop has ${bags.toLocaleString("en-US")} ${bags === 1 ? "bag" : "bags"} to sell before the alert.`,
  units: (value: number) => `${value.toLocaleString("en-US")} units`,
};
export const WebMcpLabStrings = createContext(english);
export const useStrings = () => useContext(WebMcpLabStrings);

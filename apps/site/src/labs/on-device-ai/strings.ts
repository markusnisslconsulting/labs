import { createContext, useContext } from "react";
const english = {
  intro:
    "Help Lena Meier track her replacement lamp. Chrome processes messages on your device and may download a model.",
  order: {
    label: "Order details",
    number: "Order #4711",
    item: "Alba table lamp",
    detail: "Terracotta · 1 item",
    customer: "Lena Meier",
    steps: [
      { title: "Damage reported", detail: "Monday" },
      { title: "Replacement approved", detail: "Tuesday" },
      { title: "Shipped by express", detail: "Tracking #88231" },
    ],
  },
  tools: {
    label: "Message tools",
    translate: "Translate",
    detect: "Detect",
    summary: "Summarize",
    extract: "Extract",
  },
  useTranslation: "Use latest translation",
  reply: {
    title: "Reply to Lena Meier",
    draft: "Reply draft",
    draftHint: "The sample includes two errors for Proofreader to find.",
    local: "Local draft only",
    reset: "Reset draft",
    tools: "Writing tools",
    brief: "Instructions for Writer",
    tone: "Reply tone",
    proofread:
      "Check the English draft and review the suggested changes before applying them.",
    unchanged: "No changes suggested",
    suggested: "Suggested reply",
    apply: "Apply to draft",
    dismiss: "Dismiss",
  },
  example: "View sample output",
  sampleNote: "For the original example. No model runs in this preview.",
  sampleDetection: "de · German",
  sampleSummary:
    "The lamp arrived broken. Support shipped a replacement by express delivery and waived the return. Delivery by Friday is unconfirmed.",
  sampleIssue: "Delivery status",
  sharedMessage: "Message from translation",
  translation: "Translate a customer message",
  message: "Message to translate",
  defaultMessage: "Die Kundin Meier fragt, wo Bestellung 4711 bleibt.",
  source: "Source language tag",
  sourceHint: "Use de for German or run language detection to fill this in.",
  sourceInvalid: "Enter a language tag such as de or en-GB.",
  translate: "Translate to English",
  translationResult: "English translation",
  translationCheck:
    "Compare the meaning with ‘Customer Meier asks where order 4711 is.’ Check that the order number survives. The translation may use different wording.",
  detection: "Identify the language",
  detectionIntro:
    "Detection updates the source language in the translation form. Select Translate to English to use it.",
  detect: "Detect language",
  detectionResult: "Detected language",
  detected: (language: string, confidence: number) =>
    `${language} · confidence ${confidence.toFixed(3)}`,
  undetermined:
    "Could not identify the language. Enter the source language tag in the Translate tab.",
  alreadyEnglish:
    "The source is English; the original text is shown without calling Translator.",
  summary: "Summarize the conversation",
  threadLabel: "Conversation to summarize",
  thread: [
    "Customer (Mon): Order 4711 arrived damaged, the box was crushed and the lamp inside is broken. I need a replacement before Friday.",
    "Support (Mon): We are sorry about that. Could you send a photo of the damage? A replacement usually ships within two days.",
    "Customer (Tue): Photo attached. Please confirm the replacement arrives before Friday, it is a gift.",
    "Support (Tue): Replacement approved and shipped with express delivery, tracking 88231. The damaged lamp does not need to be returned.",
  ].join("\n"),
  summaryType: "Summary type",
  summaryTypes: [
    { value: "key-points", label: "Key points" },
    { value: "headline", label: "Headline" },
    { value: "tldr", label: "Brief overview" },
    { value: "teaser", label: "Teaser" },
  ],
  summaryOptions: "Short, plain text in English.",
  stream: "Stream the result as it arrives",
  summarize: "Summarize conversation",
  summaryResult: "Summary",
  summaryCheck:
    "For the sample conversation, check that the lamp is broken, a replacement has shipped, and no return is required. Friday arrival was requested but never confirmed.",
  quota: (used: number, limit: number) =>
    `Input usage: ${used} of ${limit} model input units.`,
  tooLong:
    "This conversation is too long for one call. Shorten it and try again.",
  extraction: "Find the order number",
  extractionInput: "English message to extract from",
  extractionMessage: "Customer Meier asks where order 4711 is.",
  extract: "Extract order number and issue",
  extracted: "Structured result",
  extractionCheck:
    "Check orderNumber against the message. Remove the order number and try again: the instructions ask for an empty string when a field is missing. A valid JSON shape does not check the facts for you.",
  draft:
    "Hi Lena, your replacement lamp have shipped. You can track it with number 88231. You dont need to return the damaged lamp.",
  brief:
    "Write a short reply to Lena about order 4711. Her replacement lamp shipped by express, tracking 88231. No return is needed. Do not promise a delivery date.",
  writing: {
    writer: {
      title: "Draft a reply",
      action: "Generate reply",
      sample:
        "Hi Lena, your replacement lamp for order 4711 is on its way by express delivery. Your tracking number is 88231. You can keep the damaged lamp.",
    },
    rewriter: {
      title: "Adjust the tone",
      action: "Rewrite reply",
      sample:
        "Dear Lena, your replacement lamp has been dispatched. Please use tracking number 88231. There is no need to return the damaged lamp.",
    },
    proofreader: {
      title: "Review spelling and grammar",
      action: "Check reply",
      sample:
        "Hi Lena, your replacement lamp has shipped. You can track it with number 88231. You don’t need to return the damaged lamp.",
    },
  },
  tones: [
    { value: "more-formal", label: "More formal" },
    { value: "more-casual", label: "More casual" },
    { value: "as-is", label: "Keep current tone" },
  ],
  names: {
    translator: "Translator",
    detector: "LanguageDetector",
    summarizer: "Summarizer",
    prompt: "LanguageModel",
    writer: "Writer",
    rewriter: "Rewriter",
    proofreader: "Proofreader",
  },
  state: {
    checking: "Checking availability…",
    absent: "API not exposed by this browser",
    unavailable: "Unavailable for this configuration",
    downloadable: "Can prepare the model; a download may be needed",
    downloading: "Model preparation is in progress",
    available: "Model available",
    failed: "Availability check failed; reload to retry",
  },
  working: "Working…",
  progress: (percent: number) => `Preparing model: ${percent}%`,
  error:
    "The browser rejected the call without a reason. Reload to retry; chrome://on-device-internals shows Chrome's model state.",
};
export const OnDeviceLabStrings = createContext(english);
export const useStrings = () => useContext(OnDeviceLabStrings);

export {};

type BuiltinAiAvailability =
  "unavailable" | "downloadable" | "downloading" | "available";

declare global {
  class LanguageDetector {
    static availability(): Promise<BuiltinAiAvailability>;
    static create(options?: {
      monitor?(monitor: EventTarget): void;
    }): Promise<LanguageDetector>;
    destroy(): void;
    detect(
      text: string,
    ): Promise<Array<{ detectedLanguage: string; confidence: number }>>;
  }

  class Translator {
    static availability(options: {
      sourceLanguage: string;
      targetLanguage: string;
    }): Promise<BuiltinAiAvailability>;
    static create(options: {
      sourceLanguage: string;
      targetLanguage: string;
      monitor?(monitor: EventTarget): void;
    }): Promise<Translator>;
    translate(text: string): Promise<string>;
    destroy(): void;
  }

  interface SummarizerCreateOptions {
    expectedInputLanguages?: readonly string[];
    outputLanguage?: string;
    type?: "key-points" | "tldr" | "teaser" | "headline";
    format?: "markdown" | "plain-text";
    length?: "short" | "medium" | "long";
    monitor?(monitor: EventTarget): void;
  }

  class Summarizer {
    static availability(
      options?: SummarizerCreateOptions,
    ): Promise<BuiltinAiAvailability>;
    static create(options?: SummarizerCreateOptions): Promise<Summarizer>;
    summarize(input: string): Promise<string>;
    summarizeStreaming(input: string): ReadableStream<string>;
    measureInputUsage(input: string): Promise<number>;
    readonly inputQuota: number;
    destroy(): void;
  }

  interface LanguageModelCreateOptions {
    monitor?(monitor: EventTarget): void;
    expectedInputs?: {
      type: "text" | "image" | "audio";
      languages?: string[];
    }[];
    expectedOutputs?: { type: "text"; languages?: string[] }[];
  }

  class LanguageModel {
    static availability(
      options?: LanguageModelCreateOptions,
    ): Promise<BuiltinAiAvailability>;
    static create(options?: LanguageModelCreateOptions): Promise<LanguageModel>;
    prompt(
      input: string,
      options?: { responseConstraint?: Record<string, unknown> },
    ): Promise<string>;
    destroy(): void;
  }

  interface LanguageOptions {
    expectedInputLanguages: readonly string[];
    monitor?(target: EventTarget): void;
  }
  interface WritingOptions extends LanguageOptions {
    outputLanguage: string;
    format: "plain-text";
  }
  interface RewriteOptions extends WritingOptions {
    tone: "as-is" | "more-formal" | "more-casual";
  }
  class Writer {
    static availability(
      options: WritingOptions,
    ): Promise<BuiltinAiAvailability>;
    static create(options: WritingOptions): Promise<Writer>;
    write(prompt: string): Promise<string>;
    destroy(): void;
  }
  class Rewriter {
    static availability(
      options: RewriteOptions,
    ): Promise<BuiltinAiAvailability>;
    static create(options: RewriteOptions): Promise<Rewriter>;
    rewrite(text: string): Promise<string>;
    destroy(): void;
  }
  class Proofreader {
    static availability(
      options: LanguageOptions,
    ): Promise<BuiltinAiAvailability>;
    static create(options: LanguageOptions): Promise<Proofreader>;
    proofread(text: string): Promise<{
      correctedInput: string;
      corrections: Array<{
        startIndex: number;
        endIndex: number;
        correction: string;
      }>;
    }>;
    destroy(): void;
  }

  interface ModelContextTool {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    execute(input: Record<string, unknown>): Promise<unknown> | unknown;
  }

  type DiscoveredTool = Pick<
    ModelContextTool,
    "name" | "description" | "inputSchema"
  >;
  interface ModelContext extends EventTarget {
    getTools?(): Promise<DiscoveredTool[]>;
    executeTool?(
      tool: DiscoveredTool,
      input: Record<string, unknown>,
    ): Promise<unknown>;
    registerTool(
      tool: ModelContextTool,
      options?: { signal?: AbortSignal },
    ): Promise<void> | void;
  }

  interface Document {
    modelContext?: ModelContext;
  }
}

import descriptions from "virtual:labs-guidance";
import { Description, Markdown, useOf } from "@storybook/addon-docs/blocks";

export function Usage() {
  const { preparedMeta } = useOf("meta", ["meta"]);
  const text = descriptions[preparedMeta.id];
  const parts =
    typeof text === "string" &&
    text
      .trim()
      .match(
        /^\*\*Use it for\*\*\s+([\s\S]+?)\s+\*\*Reach\s+for\s+something\s+else\s+when\*\*\s+([\s\S]+?)(?:\n\s*\n([\s\S]*))?$/i,
      );
  if (!parts) return <Description />;
  return (
    <>
      <div className="labs-usage">
        <div>
          <strong>Use it for</strong>
          <Markdown>{parts[1]!}</Markdown>
        </div>
        <div>
          <strong>Consider an alternative when</strong>
          <Markdown>{parts[2]!}</Markdown>
        </div>
      </div>
      {parts[3] && <Markdown>{parts[3]}</Markdown>}
    </>
  );
}

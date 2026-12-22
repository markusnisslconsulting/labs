import { Source } from "@storybook/addon-docs/blocks";
import { useState } from "react";
import { sources } from "virtual:labs-guidance";
import { Select } from "../src/components/Select";

const sections = [
  { value: "MainPage", label: "Page layout" },
  { value: "Masthead", label: "Navigation and mobile menu" },
  { value: "Introduction", label: "Headline and actions" },
  { value: "Services", label: "Topic selection" },
  { value: "CaseStudy", label: "Case study" },
  { value: "Articles", label: "Featured article and list" },
  { value: "Colophon", label: "Footer" },
];

export function PageSections() {
  const [section, setSection] = useState("MainPage");
  return (
    <div className="sb-unstyled labs-sections">
      <Select
        label="Explore the page source"
        options={sections}
        value={section}
        onChange={(event) => setSection(event.target.value)}
      />
      <Source
        dark
        key={section}
        language="tsx"
        code={sources["section:" + section]}
      />
    </div>
  );
}

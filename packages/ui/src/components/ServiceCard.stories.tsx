import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { ServiceCard } from "./ServiceCard";
import { Columns } from "./Columns";
import { exampleHref } from "../../.storybook/examplePages";

function ServiceCards({ lang }: { lang: "en" | "de" }) {
  const de = lang === "de";
  const origin = "components-servicecard--" + (de ? "german" : "english");
  return (
    <Columns lang={lang}>
      <ServiceCard
        index="01"
        title={de ? "Dokumentensuche" : "Document search"}
        href={exampleHref("chat", origin)}
        action={de ? "Dokumentensuche besprechen" : "Discuss document search"}
      >
        {de
          ? "Findet der Assistent die gültige Lieferbedingung?"
          : "Can the assistant find the shipping policy that applies to this order?"}
      </ServiceCard>
      <ServiceCard
        index="02"
        title={de ? "Bestellfreigabe" : "Order approval"}
        href={exampleHref("ordering", origin)}
        action={de ? "Bestellablauf ansehen" : "Explore order approval"}
      >
        {de
          ? "Wann braucht eine Kaffeebestellung eine Freigabe?"
          : "When does a coffee order need a second pair of eyes?"}
      </ServiceCard>
    </Columns>
  );
}

const meta = {
  id: "components-servicecard",
  title: "Patterns/Website/ServiceCard",
  component: ServiceCard,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof ServiceCard>;
export default meta;
export const English: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: false, modes: { ...NARROW } },
  },
  render: () => <ServiceCards lang="en" />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: /Discuss document search/ }),
    ).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () => <ServiceCards lang="de" />,
};

export const Keyboard: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: English.render,
  play: async ({ canvas }) => {
    const links = canvas.getAllByRole("link");
    canvas.getByRole("link", { name: /Discuss document search/ }).focus();
    await userEvent.tab();
    await expect(links[1]).toHaveFocus();
  },
};

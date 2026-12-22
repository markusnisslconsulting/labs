import type { ComponentPropsWithRef } from "react";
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

/** Stands in for a router's link, which takes `to` instead of `href`. */
function RouterLink({
  to,
  children,
  ...rest
}: ComponentPropsWithRef<"a"> & { to: string }) {
  return (
    <a href={to} {...rest}>
      {children}
    </a>
  );
}
export const RouterLinkSlot: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <ServiceCard
      title="Order approval"
      action="Explore order approval"
      renderLink={<RouterLink to="#summary" className="own" />}
    >
      What to know before moving day.
    </ServiceCard>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Explore order approval" });
    await expect(link).toHaveAttribute("href", "#summary");
    await expect(link).toHaveClass("own");
  },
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

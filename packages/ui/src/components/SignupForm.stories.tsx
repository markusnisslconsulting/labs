import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { SignupForm } from "./SignupForm";
import { Stack } from "./Stack";

const send = fn();

function Example({ lang }: { lang: "en" | "de" }) {
  const de = lang === "de";
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "invalid" | "sent">("idle");
  return (
    <SignupForm
      lang={lang}
      label={de ? "E-Mail-Adresse" : "Email address"}
      placeholder="name@lindgren.example"
      action={de ? "Anmelden" : "Sign up"}
      value={email}
      onValueChange={setEmail}
      invalid={state === "invalid"}
      status={
        state === "invalid"
          ? de
            ? "Bitte prüfen Sie die Adresse."
            : "Please check the address."
          : state === "sent"
            ? de
              ? "Fast fertig: Bitte bestätigen Sie die E-Mail."
              : "Almost done: please confirm the email."
            : null
      }
      onSubmit={(event) => {
        event.preventDefault();
        const valid = email.includes("@");
        if (valid) send(email);
        setState(valid ? "sent" : "invalid");
      }}
    >
      <span>
        {de
          ? "Fiktives Formular. Es wird nichts verschickt."
          : "A fictional form. Nothing is sent."}
      </span>
    </SignupForm>
  );
}

const meta = {
  id: "components-signupform",
  title: "Patterns/Website/SignupForm",
  component: SignupForm,
  tags: ["autodocs", "stable"],
  args: {
    label: "Email address",
    action: "Sign up",
    onValueChange: fn(),
    busy: false,
    invalid: false,
  },
} satisfies Meta<typeof SignupForm>;
export default meta;

export const English: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => <Example lang="en" />,
};
export const German: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => <Example lang="de" />,
};
export const Keyboard: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: English.render,
  play: async ({ canvas }) => {
    send.mockClear();
    const field = canvas.getByRole("textbox", { name: "Email address" });
    await userEvent.tab();
    await expect(field).toHaveFocus();
    await userEvent.keyboard("ana{Enter}");
    await expect(field).toBeInvalid();
    await expect(field).toHaveAccessibleDescription(
      "Please check the address.",
    );
    await userEvent.type(field, "@lindgren.example{Enter}");
    await expect(field).toBeValid();
    await expect(send).toHaveBeenCalledTimes(1);
    await expect(send).toHaveBeenCalledWith("ana@lindgren.example");
    await expect(canvas.getByRole("status")).toHaveTextContent("Almost done");
  },
};
export const States: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <Stack gap="xl">
      <SignupForm
        label="Email address"
        action="Sign up"
        value=""
        onValueChange={fn()}
        placeholder="name@lindgren.example"
      />
      <SignupForm
        label="Email address, invalid"
        action="Sign up"
        value="ana"
        onValueChange={fn()}
        invalid
        status="Please check the address."
      />
      <SignupForm
        label="Email address, sending"
        action="Sign up"
        value="ana@lindgren.example"
        onValueChange={fn()}
        busy
        onSubmit={send}
      />
    </Stack>
  ),
};
export const Sending: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: States.render,
  play: async ({ canvas }) => {
    send.mockClear();
    const sending = canvas.getByRole("textbox", { name: /sending/ });
    await userEvent.type(sending, "{Enter}");
    await expect(send).not.toHaveBeenCalled();
    await expect(sending).toHaveFocus();
  },
};

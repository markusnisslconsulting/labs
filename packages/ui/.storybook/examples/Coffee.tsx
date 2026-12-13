import { useState } from "react";
import { Shuffle } from "lucide-react";
import { Button } from "../../src/components/Button";
import { Checkbox } from "../../src/components/Checkbox";
import { Cluster } from "../../src/components/Cluster";
import { SegmentedControl } from "../../src/components/SegmentedControl";
import { Select } from "../../src/components/Select";
import { Stack } from "../../src/components/Stack";
import "./Coffee.css";
import { CoffeeArt } from "./CoffeeArt";

const drinks = [
  { name: "Cortado", milk: 60 },
  { name: "Flat white", milk: 120 },
  { name: "Latte", milk: 180 },
];
const milks = ["Whole milk", "Oat milk", "Soy milk"];
const initial = { drink: 1, milk: 0, extra: false };

export function Coffee() {
  const [recipe, setRecipe] = useState(initial);
  const { drink, milk, extra } = recipe;
  const { name, milk: volume } = drinks[drink]!;
  const espresso = extra ? 90 : 60;
  function shuffle() {
    setRecipe({
      drink:
        (drink + 1 + Math.floor(Math.random() * (drinks.length - 1))) %
        drinks.length,
      milk: Math.floor(Math.random() * milks.length),
      extra: Math.random() < 0.5,
    });
  }
  return (
    <div className="labs-coffee">
      <div className="labs-print">
        <CoffeeArt drink={drink} extra={extra} />
        <div role="status" aria-atomic="true">
          <strong>
            {name} · {espresso + volume} ml
          </strong>
          <span>
            {espresso} ml espresso + {volume} ml {milks[milk]!.toLowerCase()}
          </span>
        </div>
      </div>
      <Stack gap="lg" className="labs-recipe">
        <h2>Coffee with Markus</h2>
        <SegmentedControl
          label="Drink"
          value={String(drink)}
          onValueChange={(value) =>
            setRecipe({ ...recipe, drink: Number(value) })
          }
        >
          {drinks.map(({ name }, index) => (
            <SegmentedControl.Option key={name} value={String(index)}>
              {name}
            </SegmentedControl.Option>
          ))}
        </SegmentedControl>
        <Select
          label="Milk"
          value={milk}
          onChange={(event) =>
            setRecipe({ ...recipe, milk: Number(event.target.value) })
          }
          options={milks.map((label, index) => ({
            label,
            value: String(index),
          }))}
        />
        <Checkbox
          label="Extra shot"
          checked={extra}
          onCheckedChange={(checked) =>
            setRecipe({ ...recipe, extra: checked })
          }
        />
        <Cluster gap="md">
          <Button leading={<Shuffle size={16} aria-hidden />} onClick={shuffle}>
            Surprise me
          </Button>
          <Button variant="outline" onClick={() => setRecipe(initial)}>
            Reset
          </Button>
        </Cluster>
      </Stack>
    </div>
  );
}

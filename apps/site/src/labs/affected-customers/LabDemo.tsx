import { DemoFrame } from "../../components/DemoFrame";
import Demo from "./Demo";
import { useStrings } from "./strings";

export default function LabDemo() {
  const s = useStrings();
  return (
    <DemoFrame
      brand="Markus Nissl Machines"
      section="Demo · Supply"
      intro={s.intro}
    >
      <Demo />
    </DemoFrame>
  );
}

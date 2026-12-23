import {
  allLinks,
  machines,
  orders,
  partName,
  type PartId,
  type Path,
  type RecordLink,
} from "./answers";
import { useStrings } from "./strings";

const nodeWidth = 21;
const left = (column: number) => column * ((100 - nodeWidth) / 3);
const top = (index: number, count: number) => ((index + 0.5) / count) * 100;
// This order keeps the lines from crossing.
const partRows: PartId[] = ["D-5", "P-20", "V-7"];

/** A picture of links that the page also lists as text. */
export function Drawing({
  paths,
  removed,
}: {
  paths: Path[];
  removed: string;
}) {
  const s = useStrings();
  const active = new Set(paths.flatMap((path) => path.links));
  const activeNodes = new Set<string>(
    paths.flatMap((path) => [
      path.part,
      path.machine,
      path.order.id,
      path.order.customer,
    ]),
  );
  const machineTop = (machine: string) =>
    top(
      machines.findIndex((item) => item === machine),
      machines.length,
    );
  const orderTop = (id: string) =>
    top(
      orders.findIndex((order) => order.id === id),
      orders.length,
    );
  const ends = (link: RecordLink) =>
    link.kind === "part"
      ? ([
          0,
          top(partRows.indexOf(link.part), partRows.length),
          machineTop(link.machine),
        ] as const)
      : ([1, machineTop(link.machine), orderTop(link.order.id)] as const);
  const line = (
    id: string,
    column: number,
    from: number,
    to: number,
    state: string,
  ) => (
    <line
      key={id}
      x1={left(column) + nodeWidth}
      x2={left(column + 1)}
      y1={from}
      y2={to}
      data-state={state}
      vectorEffect="non-scaling-stroke"
    />
  );
  const node = (id: string, label: string, column: number, y: number) => (
    <span
      key={id}
      data-active={activeNodes.has(id)}
      style={{
        insetInlineStart: `${left(column)}%`,
        insetBlockStart: `${y}%`,
        inlineSize: `${nodeWidth}%`,
      }}
    >
      {label}
    </span>
  );
  return (
    <div className="link-drawing" aria-hidden="true">
      <div className="link-columns">
        {s.columns.map((column) => (
          <span key={column}>{column}</span>
        ))}
      </div>
      <div className="link-canvas">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {allLinks.map((link) => {
            const [column, from, to] = ends(link);
            return line(
              link.id,
              column,
              from,
              to,
              link.id === removed
                ? "removed"
                : active.has(link.id)
                  ? "active"
                  : "idle",
            );
          })}
          {orders.map((order) =>
            line(
              order.id,
              2,
              orderTop(order.id),
              orderTop(order.id),
              activeNodes.has(order.id) ? "active" : "idle",
            ),
          )}
        </svg>
        {/* The non-breaking hyphen keeps part numbers on one line. */}
        {partRows.map((id, index) =>
          node(
            id,
            s.partOption(partName(id)).replace("-", "\u2011"),
            0,
            top(index, partRows.length),
          ),
        )}
        {machines.map((machine) =>
          node(machine, machine, 1, machineTop(machine)),
        )}
        {orders.map((order) =>
          node(order.id, s.orderNode(order.id), 2, orderTop(order.id)),
        )}
        {orders.map((order) =>
          node(order.customer, order.customer, 3, orderTop(order.id)),
        )}
      </div>
    </div>
  );
}

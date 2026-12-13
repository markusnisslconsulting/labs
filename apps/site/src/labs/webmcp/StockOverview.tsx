import { Slider } from "@labs/ui/components/Slider";
import { Badge } from "@labs/ui/components/Badge";
import { Stack } from "@labs/ui/components/Stack";
import { Cluster } from "@labs/ui/components/Cluster";
import type { ReactNode } from "react";
import mark from "@labs/brand/logos/white.webp";
import product from "./roastery.svg";
import { useStrings } from "./strings";

const pastLevels = [
  1580, 1490, 1440, 1380, 1250, 1190, 1090, 930, 820, 1560, 1500, 1420, 1300,
  1230, 1160,
];
export const INITIAL_STOCK = 1040;

export function StockOverview({
  point,
  available,
  onStockChange,
  children,
}: {
  point: number;
  available: number;
  onStockChange: (units: number) => void;
  children: ReactNode;
}) {
  const s = useStrings();
  const limit = Math.max(1800, point * 1.1);
  const y = (value: number) => 100 - (90 * value) / limit;
  const points = [...pastLevels, available]
    .map((value, i) => [i * 32, y(value)].join(","))
    .join(" ");
  return (
    <div className="stock-overview">
      <svg
        className="shop-art"
        viewBox="0 0 480 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <image href={product} width="480" height="300" />
        <image href={mark} x="192" y="106" width="72" height="35" />
        <g
          textAnchor="middle"
          fill="var(--uix-text-on-masthead)"
          fontFamily="var(--uix-font-display)"
        >
          <text x="228" y="163" fontSize="16" fontWeight="650">
            Markus Nissl
          </text>
          <text x="229" y="179" fontSize="10" letterSpacing="3">
            COFFEE
          </text>
          <path stroke="var(--uix-accent-on-dark)" d="M197 194h62" />
          <text x="228" y="214" fontSize="12">
            House Blend
          </text>
        </g>
      </svg>
      <Stack gap="lg" className="stock-data">
        <Cluster justify="between" gap="sm">
          <Stack gap="xs">
            <span className="demo-caption">
              {s.productId} · {s.product}
            </span>
            <h2 className="shop-heading">House Blend</h2>
          </Stack>
          {children}
        </Cluster>
        <Cluster gap="xl">
          <Stack gap="xs">
            <span className="demo-caption">In stock</span>
            <strong className="demo-metric">{s.units(available)}</strong>
          </Stack>
          <Stack gap="xs">
            <span className="demo-caption">{s.current}</span>
            <strong
              className="demo-metric"
              aria-live="polite"
              data-testid="reorder-point"
            >
              {s.units(point)}
            </strong>
          </Stack>
          <span aria-live="polite">
            <Badge tone={available <= point ? "danger" : "success"}>
              {available <= point ? "Reorder now" : "Stock healthy"}
            </Badge>
          </span>
        </Cluster>
        <Stack gap="xs">
          <svg
            className="stock-plot"
            viewBox="-4 0 488 104"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="stock-fill" x2="0" y2="1">
                <stop stopColor="currentColor" stopOpacity=".25" />
                <stop offset="1" stopColor="currentColor" stopOpacity=".02" />
              </linearGradient>
            </defs>
            <path
              stroke="currentColor"
              opacity=".14"
              d="M0 10h480M0 40h480M0 70h480M0 100h480"
            />
            <polygon
              fill="url(#stock-fill)"
              points={`0,100 ${points} 480,100`}
            />
            <polyline
              stroke="currentColor"
              strokeWidth="2.5"
              points={points}
              fill="none"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="480" cy={y(available)} r="4" fill="currentColor" />
            <line
              x2="480"
              y1={y(point)}
              y2={y(point)}
              stroke="var(--shop-marker)"
              strokeWidth="2"
              strokeDasharray="5 4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <Cluster justify="between" gap="sm" className="demo-caption">
            <span>Stock · last 16 days</span>
            <span className="stock-key">Reorder point</span>
          </Cluster>
        </Stack>
        <p className="demo-caption">
          {available <= point
            ? "The alert is on. Raise stock or lower the reorder point to clear it."
            : "The dashed line is your reorder point. Drag stock down to the line to trigger the alert."}
        </p>
        <Slider
          label="Simulate today’s stock"
          value={available}
          onValueChange={onStockChange}
          max={1800}
          step={10}
          showValue={false}
        />
      </Stack>
    </div>
  );
}

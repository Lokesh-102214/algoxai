import { useId } from "react";

export type DiagramKind = "graph" | "sorting" | "tree" | "pathfinding";
interface TechnicalDrawingProps {
  kind?: DiagramKind;
  step?: number;
  hero?: boolean;
}
const graphNodes = [
  [110, 240],
  [210, 170],
  [240, 310],
  [350, 105],
  [355, 235],
  [390, 365],
  [495, 170],
  [505, 300],
  [625, 110],
  [640, 240],
  [650, 370],
  [770, 180],
  [805, 300],
  [900, 235],
];
const edges = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 4],
  [3, 6],
  [4, 5],
  [4, 6],
  [4, 7],
  [5, 7],
  [6, 7],
  [6, 8],
  [6, 9],
  [7, 9],
  [7, 10],
  [8, 9],
  [8, 11],
  [9, 10],
  [9, 11],
  [9, 12],
  [10, 12],
  [11, 12],
  [11, 13],
  [12, 13],
];
const route = [0, 1, 4, 6, 9, 11, 13];

export default function TechnicalDrawing({
  kind = "graph",
  step = 0,
  hero = false,
}: TechnicalDrawingProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={`technical-drawing ${hero ? "hero-drawing" : ""}`}
      viewBox="0 0 1000 470"
      role="img"
      aria-label={`${kind} algorithm technical illustration, step ${step + 1}`}
    >
      <defs>
        <pattern
          id={`grid-${id}`}
          width="35"
          height="35"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 35 0 L 0 0 0 35"
            fill="none"
            stroke="currentColor"
            strokeWidth=".45"
            opacity=".23"
          />
        </pattern>
      </defs>
      <rect width="1000" height="470" fill={`url(#grid-${id})`} />
      <g
        className="drawing-guides"
        fill="none"
        stroke="currentColor"
        strokeWidth=".7"
      >
        <path
          d="M50 35v400h900M50 400h900M95 35v400M905 35v400"
          strokeDasharray="4 6"
        />
        {[95, 230, 365, 500, 635, 770, 905].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 395v10M${x} 40v-10`} />
            <text
              x={x}
              y="425"
              stroke="none"
              fill="currentColor"
              textAnchor="middle"
            >
              {String(i).padStart(2, "0")}
            </text>
          </g>
        ))}
        <text x="50" y="25" stroke="none" fill="currentColor">
          {kind === "graph"
            ? "FIG. 01 / WEIGHTED NETWORK"
            : `FIG. 02 / ${kind.toUpperCase()}`}
        </text>
        <text x="950" y="25" textAnchor="end" stroke="none" fill="currentColor">
          ALGOXAI RESEARCH LAB
        </text>
      </g>
      {kind === "graph" && (
        <>
          <g stroke="currentColor" fill="none" className="graph-edges">
            {edges.map(([a, b], i) => (
              <g key={i}>
                <line
                  x1={graphNodes[a][0]}
                  y1={graphNodes[a][1]}
                  x2={graphNodes[b][0]}
                  y2={graphNodes[b][1]}
                />
                {i % 3 === 0 && (
                  <text
                    x={(graphNodes[a][0] + graphNodes[b][0]) / 2 + 8}
                    y={(graphNodes[a][1] + graphNodes[b][1]) / 2 - 8}
                    fill="currentColor"
                    stroke="none"
                  >
                    {(i % 7) + 2}
                  </text>
                )}
              </g>
            ))}
          </g>
          <path
            className="route-shadow"
            d={route
              .map((n, i) => `${i ? "L" : "M"}${graphNodes[n].join(" ")}`)
              .join(" ")}
            fill="none"
          />
          <polyline
            className="active-route"
            points={route
              .slice(0, Math.min(step + 2, route.length))
              .map((n) => graphNodes[n].join(","))
              .join(" ")}
            fill="none"
          />
          {graphNodes.map(([x, y], i) => (
            <g
              key={i}
              className={
                route.slice(0, step + 2).includes(i)
                  ? "graph-node visited"
                  : "graph-node"
              }
            >
              <circle cx={x} cy={y} r="15" />
              <circle cx={x} cy={y} r="4" />
              <text x={x} y={y - 26} textAnchor="middle">
                {String.fromCharCode(65 + i)}
              </text>
              {(i === 0 || i === 13) && (
                <>
                  <circle
                    cx={x}
                    cy={y}
                    r="24"
                    strokeDasharray="2 4"
                    fill="none"
                  />
                  <text x={x} y={y + 43} textAnchor="middle">
                    {i === 0 ? "SOURCE" : "TARGET"}
                  </text>
                </>
              )}
            </g>
          ))}
          <g className="redline">
            <path
              d="M110 355v20h385v-20M110 370l5 5-5 5M495 370l-5 5 5 5"
              fill="none"
            />
            <text x="300" y="365" textAnchor="middle">
              minimum cumulative distance
            </text>
          </g>
        </>
      )}
      {kind === "sorting" && (
        <>
          {Array.from({ length: 22 }, (_, i) => {
            const h = 40 + ((i * 47 + 31) % 220);
            const sorted = i < step * 4;
            return (
              <g key={i} className={sorted ? "sort-bar selected" : "sort-bar"}>
                <rect
                  x={105 + i * 36}
                  y={380 - (sorted ? 40 + i * 10 : h)}
                  width="23"
                  height={sorted ? 40 + i * 10 : h}
                  rx="2"
                />
                <text x={116 + i * 36} y="397" textAnchor="middle">
                  {i}
                </text>
              </g>
            );
          })}
          <text className="diagram-note" x="105" y="80">
            A[i] ≤ A[i + 1]
          </text>
        </>
      )}
      {kind === "tree" && (
        <>
          {[
            [500, 85],
            [290, 190],
            [710, 190],
            [185, 310],
            [395, 310],
            [605, 310],
            [815, 310],
          ].map(([x, y], i, arr) => (
            <g key={i}>
              {i > 0 && (
                <line
                  className="tree-edge"
                  x1={arr[Math.floor((i - 1) / 2)][0]}
                  y1={arr[Math.floor((i - 1) / 2)][1]}
                  x2={x}
                  y2={y}
                />
              )}
              <circle
                className={i <= step ? "tree-node selected" : "tree-node"}
                cx={x}
                cy={y}
                r="25"
              />
              <text className="tree-value" x={x} y={y + 5} textAnchor="middle">
                {[50, 25, 75, 12, 38, 62, 88][i]}
              </text>
            </g>
          ))}
          <text className="diagram-note" x="685" y="75">
            left &lt; root &lt; right
          </text>
        </>
      )}
      {kind === "pathfinding" && (
        <>
          {Array.from({ length: 130 }, (_, i) => {
            const x = i % 26;
            const y = Math.floor(i / 26);
            const wall = (x === 8 || x === 17) && y !== (x === 8 ? 3 : 1);
            const path =
              (y === 3 && x <= 11) ||
              (x === 11 && y >= 1 && y <= 3) ||
              (y === 1 && x >= 11);
            return (
              <rect
                key={i}
                x={100 + x * 31}
                y={120 + y * 48}
                width="27"
                height="42"
                rx="2"
                className={
                  wall
                    ? "grid-wall"
                    : path && x < step * 5 + 3
                      ? "grid-path"
                      : "grid-cell"
                }
              />
            );
          })}
          <text className="diagram-note" x="100" y="80">
            f(n) = g(n) + h(n)
          </text>
        </>
      )}
    </svg>
  );
}

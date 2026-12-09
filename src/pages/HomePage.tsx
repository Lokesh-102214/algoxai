import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Box,
  Braces,
  Check,
  Code2,
  Copy,
  GitBranch,
  Github,
  Layers,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Route,
  Search,
  Share2,
} from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import TechnicalDrawing, {
  type DiagramKind,
} from "@/components/TechnicalDrawing";

const categories: {
  id: DiagramKind;
  title: string;
  icon: typeof GitBranch;
  label: string;
  heading: string;
  description: string;
  complexity: string;
  tool: string;
}[] = [
  {
    id: "graph",
    title: "Graph algorithms",
    icon: GitBranch,
    label: "CONNECTIONS, MADE CLEAR",
    heading: "Find the logic in every connection.",
    description:
      "Follow a traversal, inspect each visited node, and see how a shortest path emerges. Make the relationships behind the code tangible.",
    complexity: "O(V + E)",
    tool: "graph",
  },
  {
    id: "sorting",
    title: "Sorting & searching",
    icon: Layers,
    label: "ORDER FROM COMPLEXITY",
    heading: "Every comparison tells a story.",
    description:
      "Watch values move into place. Change the input, follow each comparison, and explore the mechanics of Bubble, Selection, and Insertion sort.",
    complexity: "O(n²)",
    tool: "sorting",
  },
  {
    id: "tree",
    title: "Trees & structures",
    icon: Box,
    label: "THINK IN DIMENSIONS",
    heading: "A new perspective on data.",
    description:
      "Trace the branches of a binary search tree, then open the spatial lab to insert values, inspect traversals, and explore the structure in 3D.",
    complexity: "O(h)",
    tool: "bst3d",
  },
  {
    id: "pathfinding",
    title: "Pathfinding",
    icon: Route,
    label: "THE WAY FORWARD",
    heading: "Explore every possible next step.",
    description:
      "Build a grid, place obstacles, and compare how A* and Dijkstra explore the space between a starting point and a destination.",
    complexity: "O((V + E) log V)",
    tool: "pathfinding",
  },
];
const capabilities = [
  {
    number: "01",
    icon: Search,
    title: "Inspect every step",
    text: "Move through execution at your pace. Understand what changed, and why it matters.",
    link: "/visualizations",
    action: "Explore the lab",
  },
  {
    number: "02",
    icon: Braces,
    title: "Go beyond the diagram",
    text: "Connect intuition to implementation with curated problems and focused learning paths.",
    link: "/practice",
    action: "Find your next problem",
  },
  {
    number: "03",
    icon: Share2,
    title: "Make understanding reusable",
    text: "Export execution traces and share reproducible states in your docs, lessons, or code reviews.",
    link: "/product",
    action: "Meet the platform",
  },
];

export default function HomePage() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState<DiagramKind>("graph");
  const [copied, setCopied] = useState(false);
  const category = categories.find((c) => c.id === active)!;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () =>
        setStep((s) => {
          if (s >= 5) {
            setPlaying(false);
            return 5;
          }
          return s + 1;
        }),
      850,
    );
    return () => window.clearInterval(timer);
  }, [playing]);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const chartData = [4, 8, 12, 16, 20, 24].map((n) => ({
    n,
    primary:
      active === "sorting"
        ? (n * (n - 1)) / 2
        : active === "tree"
          ? Math.ceil(Math.log2(n + 1))
          : active === "pathfinding"
            ? Math.round(n * Math.log2(n))
            : n + Math.floor(n * 1.5),
    reference:
      active === "sorting"
        ? n * n
        : active === "tree"
          ? n
          : active === "pathfinding"
            ? n * n
            : (n * n) / 2,
  }));
  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText("npm install algoxai");
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-content page-width">
          <a href="#explore" className="hero-eyebrow">
            <span className="status-dot" /> An open lab for algorithmic thinking{" "}
            <ArrowUpRight size={12} />
          </a>
          <h1>
            See the logic.
            <br />
            <span>Build the intuition.</span>
          </h1>
          <p className="hero-description">
            A new perspective on algorithms. Explore the structures,
            <br className="hidden sm:block" /> trace the decisions, and turn
            abstract code into understanding.
          </p>
          <p className="hero-scope">
            Interactive visualizations <span>·</span> Observable execution{" "}
            <span>·</span> AI-guided learning
          </p>
          <div className="hero-buttons">
            <Button asChild size="lg">
              <Link to="/visualizations">
                Enter the lab <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href="https://github.com/Lokesh-102214/algoxai"
                target="_blank"
                rel="noreferrer"
              >
                <Github /> View on GitHub <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
        <div className="hero-showcase page-width">
          <div className="showcase-heading">
            <div>
              <span className="status-dot" />
              <span>THE OBSERVABLE CANVAS</span>
              <span className="showcase-tag">Interactive preview</span>
            </div>
            <Link
              to="/visualizations?tool=graph"
              aria-label="Open graph visualization in the lab"
            >
              <Maximize2 size={15} />
            </Link>
          </div>
          <TechnicalDrawing hero step={step} />
          <div className="canvas-bottom">
            <div className="canvas-caption">
              <GitBranch size={17} />
              <span>
                Weighted graph
                <span className="caption-detail">
                  {" "}
                  / shortest-path illustration
                </span>
              </span>
            </div>
            <div className="playback-controls">
              <span className="step-label">
                STEP {String(step + 1).padStart(2, "0")} / 06
              </span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Reset illustration"
                onClick={() => {
                  setStep(0);
                  setPlaying(false);
                }}
              >
                <RotateCcw />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (step === 5) setStep(0);
                  setPlaying(!playing);
                }}
              >
                {playing ? <Pause /> : <Play />}
                {playing ? "Pause" : "Run trace"}
              </Button>
            </div>
          </div>
        </div>
        <div className="hero-footnote page-width">
          <span>
            BUILT FOR CURIOUS MINDS. DESIGNED FOR DEEPER UNDERSTANDING.
          </span>
          <a href="#explore">
            Scroll to explore <ArrowDown size={13} />
          </a>
        </div>
      </section>

      <section id="explore" className="explore-section page-width">
        <div className="section-intro">
          <div>
            <p className="eyebrow">01 / EXPLORE THE FUNDAMENTALS</p>
            <h2>
              Complex ideas.
              <br />
              <span>A clearer perspective.</span>
            </h2>
          </div>
          <p>
            Less memorizing. More understanding.
            <br />
            Explore the building blocks of computation,
            <br className="hidden sm:block" /> one meaningful interaction at a
            time.
          </p>
        </div>
        <div className="discipline-layout">
          <div
            className="category-list"
            role="group"
            aria-label="Algorithm categories"
          >
            {categories.map(({ id, title, icon: Icon }, i) => (
              <button
                key={id}
                type="button"
                aria-pressed={active === id}
                className={`category-button ${active === id ? "active" : ""}`}
                onClick={() => setActive(id)}
              >
                <span className="category-index">0{i + 1}</span>
                <Icon size={17} />
                <span>{title}</span>
                <ArrowUpRight size={14} />
              </button>
            ))}
            <p className="category-note">
              Different structures.
              <br />
              One connected way to learn.
            </p>
          </div>
          <div className="discipline-visual" key={active}>
            <TechnicalDrawing kind={active} step={4} />
            <div className="drawing-caption">
              <span>EXECUTION MODEL</span>
              <span>{category.complexity}</span>
            </div>
          </div>
          <div className="discipline-detail" aria-live="polite">
            <p className="eyebrow">{category.label}</p>
            <h3>{category.heading}</h3>
            <p>{category.description}</p>
            <Link
              className="text-action"
              to={`/visualizations?tool=${category.tool}`}
            >
              Explore {category.title.toLowerCase()} <ArrowUpRight size={15} />
            </Link>
            <div className="complexity-chart">
              <div className="chart-heading">
                <span>Growth, at a glance</span>
                <span>THEORETICAL</span>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 10, right: 10, bottom: 0, left: -30 }}
                  >
                    <CartesianGrid
                      stroke="var(--chart-grid)"
                      vertical={false}
                      strokeDasharray="2 4"
                    />
                    <XAxis
                      dataKey="n"
                      tick={{ fill: "var(--chart-text)", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "var(--chart-text)", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      width={55}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 10,
                        fontSize: 11,
                      }}
                      labelFormatter={(n) => `Input size: ${n}`}
                    />
                    <Line
                      name="Model"
                      type="monotone"
                      dataKey="primary"
                      stroke="var(--diagram-accent)"
                      strokeWidth={1.8}
                      dot={{ r: 2 }}
                      isAnimationActive={false}
                    />
                    <Line
                      name="Reference"
                      type="monotone"
                      dataKey="reference"
                      stroke="var(--redline)"
                      strokeWidth={1}
                      strokeDasharray="3 4"
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="chart-caption">
                <i /> Model <i /> Reference{" "}
                <span>Illustrative growth · input size n</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="capabilities-section">
        <div className="page-width">
          <div className="section-intro">
            <div>
              <p className="eyebrow">02 / FROM OBSERVATION TO UNDERSTANDING</p>
              <h2>
                Not just visible.
                <br />
                <span>Understandable.</span>
              </h2>
            </div>
            <Link className="text-action" to="/how-it-works">
              See how it works <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="capability-grid">
            {capabilities.map(
              ({ number, icon: Icon, title, text, link, action }) => (
                <article key={number}>
                  <div className="capability-top">
                    <Icon size={23} strokeWidth={1.3} />
                    <span>{number}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Link to={link} className="text-action">
                    {action}
                    <ArrowUpRight size={14} />
                  </Link>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="open-source-section page-width">
        <div>
          <p className="eyebrow">
            <Code2 size={14} /> OPEN BY DESIGN
          </p>
          <h2>
            Your next idea,
            <br />
            <span>built on understanding.</span>
          </h2>
          <p>
            Bring observable algorithms into your own projects.
            <br />
            Explore the source, embed a visualizer, or help shape what comes
            next.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" variant="outline">
              <a
                href="https://github.com/Lokesh-102214/algoxai"
                target="_blank"
                rel="noreferrer"
              >
                <Github /> Explore the source <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link to="/learning-hub">
                Start learning <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="code-install">
          <div>
            <span className="code-dot" />
            <span className="code-dot" />
            <span className="code-dot" />
            <span>GET STARTED</span>
          </div>
          <p>
            <span>$</span> npm install algoxai{" "}
            <button
              type="button"
              onClick={copyCommand}
              aria-label={
                copied ? "Install command copied" : "Copy install command"
              }
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </p>
          <pre>
            <span>import</span> {"{ SortingVisualizer }"}
            <br /> <span>from</span> <em>'algoxai'</em>;<br />
            <br />
            <span>export default function</span> App() {"{"}
            <br /> <span>return</span> &lt;<em>SortingVisualizer</em> /&gt;;
            <br />
            {"}"}
          </pre>
          <div className="code-install-bottom">
            <span className="status-dot" />
            {copied
              ? "Command copied to clipboard"
              : "TypeScript engines. React components. Yours to build with."}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Badge } from "@/components/ui/badge";
import SortingVisualizer from "../components/visualizers/SortingVisualizer";
import GraphVisualizer from "../components/visualizers/GraphVisualizer";
import TowerOfHanoi from "../components/visualizers/TowerOfHanoi";
import BST3DVisualizer from "../components/visualizers/BST3DVisualizer";
import PathfindingVisualizer from "../components/visualizers/PathfindingVisualizer";
import {
  Box,
  Github,
  Layers,
  Compass,
  Code2,
  GitBranch,
  ArrowUpRight,
} from "lucide-react";

type VisualizerTool = "bst3d" | "pathfinding" | "sorting" | "graph" | "hanoi";

const VisualizationPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTool = searchParams.get("tool") as VisualizerTool | null;
  const initialTool: VisualizerTool =
    requestedTool &&
    ["bst3d", "pathfinding", "sorting", "graph", "hanoi"].includes(
      requestedTool,
    )
      ? requestedTool
      : "bst3d";

  const [activeVisualizer, setActiveVisualizer] =
    useState<VisualizerTool>(initialTool);

  useEffect(() => {
    setActiveVisualizer(initialTool);
  }, [initialTool]);

  const visualizers = [
    {
      id: "bst3d" as const,
      title: "3D Binary Search Tree",
      description:
        "Insert, search, and traverse spatial trees in interactive 3D with customizable input & trace export",
      difficulty: "Medium",
      icon: "🌳",
      badge: "3D Spatial",
      features: ["3D orbit & zoom", "Custom array input", "JSON trace export"],
    },
    {
      id: "pathfinding" as const,
      title: "Pathfinding (A* & Dijkstra)",
      description:
        "Solve shortest paths across obstacle grids with Manhattan heuristics and step-by-step exploration",
      difficulty: "Hard",
      icon: "🧭",
      badge: "New Engine",
      features: [
        "Interactive walls",
        "A* & Dijkstra engines",
        "Heuristic comparison",
      ],
    },
    {
      id: "sorting" as const,
      title: "Sorting Algorithms",
      description:
        "Compare Bubble, Selection, and Insertion sorts with custom arrays, speed controls, and traces",
      difficulty: "Easy",
      icon: "📊",
      badge: "Replayable",
      features: ["Custom array inputs", "Real-time step logs", "Trace export"],
    },
    {
      id: "graph" as const,
      title: "Graph Traversal",
      description:
        "Watch BFS and DFS algorithms explore cyclic graph structures with path reconstruction",
      difficulty: "Medium",
      icon: "🌐",
      badge: "Canvas 2D",
      features: [
        "BFS/DFS engines",
        "Interactive nodes",
        "Shortest path resolution",
      ],
    },
    {
      id: "hanoi" as const,
      title: "Tower of Hanoi",
      description:
        "Classic recursive divide-and-conquer problem with optimal move count calculations",
      difficulty: "Medium",
      icon: "🗼",
      badge: "Recursive",
      features: [
        "Optimal 2ⁿ - 1 moves",
        "Step playback",
        "Disk count controls",
      ],
    },
  ];

  const selectVisualizer = (id: VisualizerTool) => {
    setActiveVisualizer(id);
    setSearchParams({ tool: id });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "cp-difficulty-easy";
      case "Medium":
        return "cp-difficulty-medium";
      case "Hard":
        return "cp-difficulty-hard";
      default:
        return "cp-difficulty-easy";
    }
  };

  const renderVisualizer = () => {
    switch (activeVisualizer) {
      case "bst3d":
        return <BST3DVisualizer />;
      case "pathfinding":
        return <PathfindingVisualizer />;
      case "sorting":
        return <SortingVisualizer />;
      case "graph":
        return <GraphVisualizer />;
      case "hanoi":
        return <TowerOfHanoi />;
      default:
        return <BST3DVisualizer />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="workbench-intro">
        <div>
          <p className="eyebrow">THE OBSERVABLE LAB / INTERACTIVE TOOLS</p>
          <h1>Make the abstract tangible.</h1>
          <p>
            Change an input. Trace a decision. See how an algorithm really
            works.
          </p>
        </div>
        <a
          className="text-action"
          href="https://github.com/Lokesh-102214/algoxai"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={15} /> Explore the source <ArrowUpRight size={14} />
        </a>
      </div>
      <div
        className="workbench-tabs"
        role="group"
        aria-label="Choose a visualizer"
      >
        {visualizers.map((viz, i) => {
          const Icon = [Box, Compass, Layers, GitBranch, Code2][i];
          return (
            <button
              key={viz.id}
              type="button"
              aria-pressed={activeVisualizer === viz.id}
              onClick={() => selectVisualizer(viz.id)}
              className={`workbench-tab ${activeVisualizer === viz.id ? "active" : ""}`}
            >
              <Icon size={18} />
              <span>{viz.title}</span>
              <span className="workbench-tab-badge">{viz.badge}</span>
            </button>
          );
        })}
      </div>

      {/* Active Visualizer Panel */}
      <Card className="p-3 sm:p-6 bg-card border-border/70">
        <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-foreground">
              {visualizers.find((v) => v.id === activeVisualizer)?.title}
            </h2>
            <Badge
              className={getDifficultyColor(
                visualizers.find((v) => v.id === activeVisualizer)
                  ?.difficulty || "Easy",
              )}
            >
              {visualizers.find((v) => v.id === activeVisualizer)?.difficulty}
            </Badge>
          </div>

          <div className="flex items-center space-x-2">
            <Badge
              variant="outline"
              className="text-xs border-primary/30 text-primary"
            >
              Observable Engine
            </Badge>
            <Badge variant="outline" className="text-xs border-border">
              Permalinks Enabled
            </Badge>
          </div>
        </div>

        {/* Visualizer Component */}
        <ErrorBoundary key={activeVisualizer}>
          {renderVisualizer()}
        </ErrorBoundary>

        {/* Integration Instructions */}
        <div className="mt-6 p-4 bg-muted/40 rounded-lg border border-border/50">
          <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider mb-2">
            Engineering & Developer Usage:
          </h4>
          <div className="text-xs text-muted-foreground space-y-1">
            <p>
              • <strong>Shareable Permalinks:</strong> Click "Share Link" on any
              visualizer to get a URL that re-creates the exact state, custom
              inputs, and algorithm for PR comments, docs, or bug reports.
            </p>
            <p>
              • <strong>Step Trace Export:</strong> Click "Export Trace" to
              download immutable JSON step arrays for unit test reproduction,
              LLM reasoning, or documentation snapshots.
            </p>
            <p>
              • <strong>Engine Reuse:</strong> All algorithms are pure functions
              decoupled from renderers. Import from{" "}
              <code className="text-foreground">algoxai</code> to use the logic
              directly in your own tools or CLIs.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default VisualizationPage;

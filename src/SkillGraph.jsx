import { useEffect, useRef, useState } from "react";

// id: [x, y, kind]
const start = {
  Me: [250, 235, "me"],
  "AI & Data": [155, 145, "hub"],
  "Full stack": [365, 200, "hub"],
  Tools: [240, 350, "hub"],
  LangGraph: [72, 70],
  RAG: [190, 45],
  NLP: [45, 185],
  LLMs: [45, 128],
  Neo4j: [290, 92],
  React: [430, 100],
  FastAPI: [440, 270],
  "Node.js": [368, 312],
  Python: [85, 255],
  Docker: [165, 435],
  Git: [300, 438],
  SQL: [385, 390],
};

const HOLD_MS = 4000; // a dragged node goes home after this long
const REACH = 55; // how close the cursor must be for a node to lean to it

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const links = [
  ["Me", "AI & Data"], ["Me", "Full stack"], ["Me", "Tools"],
  ...["LangGraph", "RAG", "NLP", "LLMs", "Neo4j", "Python"].map((n) => ["AI & Data", n]),
  ...["React", "FastAPI", "Node.js", "Neo4j"].map((n) => ["Full stack", n]),
  ...["Docker", "Git", "SQL"].map((n) => ["Tools", n]),
];

function SkillGraph() {
  const svg = useRef(null);
  const [nodes, setNodes] = useState(start);
  const [hovered, setHovered] = useState(null);
  const [held, setHeld] = useState(null);
  const current = useRef(start); // where each node is now
  const targets = useRef({ ...start }); // where each node is heading
  const frame = useRef(null);
  const timer = useRef(null);
  const active = held ?? hovered;

  const near = (id) =>
    !active || id === active || links.some((l) => l.includes(id) && l.includes(active));

  // Ease every node towards its target until they all arrive
  const glide = () => {
    if (frame.current) return;

    const step = () => {
      let moving = false;
      current.current = Object.fromEntries(
        Object.entries(current.current).map(([id, [x, y, kind]]) => {
          const [tx, ty] = targets.current[id];
          const done = Math.abs(tx - x) < 0.5 && Math.abs(ty - y) < 0.5;
          if (!done) moving = true;
          return [id, done ? [tx, ty, kind] : [x + (tx - x) * 0.25, y + (ty - y) * 0.25, kind]];
        })
      );
      setNodes(current.current);
      frame.current = moving ? requestAnimationFrame(step) : null;
    };
    frame.current = requestAnimationFrame(step);
  };

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      frame.current = null;
      clearTimeout(timer.current);
    },
    []
  );

  const toGraph = (x, y) => new DOMPoint(x, y).matrixTransform(svg.current.getScreenCTM().inverse());

  // Hovering only nudges a node. Move away and it goes back, so there is nothing to let go of.
  const hover = (event) => {
    if (held || event.pointerType !== "mouse") return;
    const point = toGraph(event.clientX, event.clientY);
    const distance = (id) => Math.hypot(start[id][0] - point.x, start[id][1] - point.y);
    const id = Object.keys(start).sort((a, b) => distance(a) - distance(b))[0];
    const next = distance(id) < REACH ? id : null;

    if (hovered && hovered !== next) targets.current[hovered] = start[hovered];
    if (next) targets.current[next] = [point.x, point.y];
    setHovered(next);
    glide();
  };

  const leave = () => {
    if (held || !hovered) return;
    targets.current[hovered] = start[hovered];
    setHovered(null);
    glide();
  };

  const pickUp = (id) => {
    clearTimeout(timer.current);
    setHeld(id);
    timer.current = setTimeout(() => {
      setHeld(null);
      setHovered(null);
      targets.current = { ...start };
      glide();
    }, HOLD_MS);
  };

  // While the button (or finger) is down the node follows it anywhere on screen
  useEffect(() => {
    if (!held) return;

    const move = (event) => {
      const top = document.querySelector(".header").getBoundingClientRect().bottom;
      const point = toGraph(
        clamp(event.clientX, 50, document.documentElement.clientWidth - 50),
        clamp(event.clientY, top + 24, window.innerHeight - 24)
      );
      targets.current[held] = [point.x, point.y];
      current.current = { ...current.current, [held]: [point.x, point.y, current.current[held][2]] };
      setNodes(current.current);
    };

    const drop = () => {
      setHeld(null);
      setHovered(null);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", drop);
    window.addEventListener("pointercancel", drop);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", drop);
      window.removeEventListener("pointercancel", drop);
    };
  }, [held]);

  return (
    <figure className="graph">
      <svg
        ref={svg}
        viewBox="0 0 500 480"
        role="img"
        aria-label="Knowledge graph of my skills: AI and data, full stack, and tools"
        onPointerMove={hover}
        onPointerLeave={leave}
      >
        {links.map(([a, b]) => (
          <line
            key={a + b}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            className={active && a !== active && b !== active ? "faded" : ""}
          />
        ))}

        {Object.entries(nodes).map(([id, [x, y, kind = "leaf"]]) => {
          const width = kind === "me" ? 68 : id.length * 9 + 28;
          const height = kind === "me" ? 68 : 36;
          return (
            <g
              key={id}
              transform={`translate(${x} ${y})`}
              className={`node ${kind}${near(id) ? "" : " faded"}`}
              onPointerDown={(event) => {
                event.preventDefault();
                pickUp(id);
              }}
            >
              <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={height / 2} />
              <text dy="0.35em">{id}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        my skills as a knowledge graph. <span className="mouseOnly">hover to nudge a node, or hold and drag it</span>
        <span className="touchOnly">hold a node and drag it</span>
      </figcaption>
    </figure>
  );
}

export default SkillGraph;

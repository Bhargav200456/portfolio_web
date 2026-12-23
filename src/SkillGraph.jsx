import { useRef, useState } from "react";

// id: [x, y, kind]
const start = {
  Me: [250, 235, "me"],
  "AI & Data": [155, 145, "hub"],
  "Full stack": [365, 200, "hub"],
  Tools: [240, 350, "hub"],
  LangGraph: [72, 70],
  RAG: [190, 45],
  NLP: [45, 185],
  LLMs: [92, 262],
  Neo4j: [290, 92],
  React: [430, 100],
  FastAPI: [440, 270],
  "Node.js": [368, 312],
  Python: [105, 345],
  Docker: [165, 435],
  Git: [300, 438],
  SQL: [385, 390],
};

const links = [
  ["Me", "AI & Data"], ["Me", "Full stack"], ["Me", "Tools"],
  ...["LangGraph", "RAG", "NLP", "LLMs", "Neo4j"].map((n) => ["AI & Data", n]),
  ...["React", "FastAPI", "Node.js", "Neo4j"].map((n) => ["Full stack", n]),
  ...["Python", "Docker", "Git", "SQL"].map((n) => ["Tools", n]),
];

function SkillGraph() {
  const svg = useRef(null);
  const [nodes, setNodes] = useState(start);
  const [active, setActive] = useState(null);
  const [dragging, setDragging] = useState(null);

  const near = (id) =>
    !active || id === active || links.some((l) => l.includes(id) && l.includes(active));

  const move = (event) => {
    if (!dragging) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      svg.current.getScreenCTM().inverse()
    );
    const x = Math.min(450, Math.max(50, point.x));
    const y = Math.min(460, Math.max(25, point.y));
    setNodes((all) => ({ ...all, [dragging]: [x, y, all[dragging][2]] }));
  };

  const release = () => {
    setDragging(null);
    setActive(null);
  };

  return (
    <figure className="graph">
      <svg
        ref={svg}
        viewBox="0 0 500 480"
        role="img"
        aria-label="Knowledge graph of my skills: AI and data, full stack, and tools"
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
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
              onPointerEnter={() => !dragging && setActive(id)}
              onPointerLeave={() => !dragging && setActive(null)}
              onPointerDown={(event) => {
                event.currentTarget.releasePointerCapture(event.pointerId);
                setDragging(id);
                setActive(id);
              }}
            >
              <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={height / 2} />
              <text dy="0.35em">{id}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>my skills as a knowledge graph. go on, drag one</figcaption>
    </figure>
  );
}

export default SkillGraph;

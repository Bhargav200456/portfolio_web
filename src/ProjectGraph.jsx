import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

// Positions are percentages of the graph box: one layout for wide screens, one for phones.
const LAYOUT = {
  wide: {
    root: [50, 50],
    "AI & Data": { hub: [29, 34], leaves: [[11, 17], [31, 8], [9, 42], [50, 15], [12, 64]] },
    "Full stack": { hub: [72, 34], leaves: [[89, 16], [90, 46], [69, 8]] },
    "Tools & libraries": { hub: [33, 73], leaves: [[13, 87], [44, 92]] },
    Other: { hub: [70, 72], leaves: [[87, 86]] },
  },
  narrow: {
    root: [50, 4.5],
    "AI & Data": { hub: [50, 11], leaves: [[26, 19], [74, 19], [26, 27], [74, 27], [50, 35]] },
    "Full stack": { hub: [50, 44], leaves: [[26, 52], [74, 52], [50, 60]] },
    "Tools & libraries": { hub: [50, 69], leaves: [[26, 77], [74, 77]] },
    Other: { hub: [50, 87], leaves: [[50, 95]] },
  },
};

const PHONE = "(max-width: 860px)";
const CAN_HOVER = "(hover: hover) and (min-width: 861px)";

function useMedia(text) {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(text);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(text).matches
  );
}

// Put the details card right beside its project, so the mouse can move straight onto it
function place(card, node) {
  const box = node.getBoundingClientRect();
  const top = document.querySelector(".header").getBoundingClientRect().bottom + 8;
  const onLeft = box.left + box.width / 2 < document.documentElement.clientWidth / 2;
  const lowest = Math.max(top, window.innerHeight - card.offsetHeight - 8);
  card.style.left = `${onLeft ? box.right : box.left - card.offsetWidth}px`;
  card.style.top = `${Math.min(lowest, Math.max(top, box.top + box.height / 2 - card.offsetHeight / 2))}px`;
}

const at = ([x, y]) => ({ left: `${x}%`, top: `${y}%` });

// A project graph: the root links to categories, categories to projects,
// and dashed lines join projects that share a technology.
function ProjectGraph({ categories, projects, category, onCategory, renderProject }) {
  const [selected, setSelected] = useState(null); // tapped, shown as a pop-up
  const [preview, setPreview] = useState(null); // pointed at: { project, node }
  const [pointed, setPointed] = useState(null);
  const dialog = useRef(null);
  const card = useRef(null);
  const closing = useRef(null);
  const phone = useMedia(PHONE);
  const canHover = useMedia(CAN_HOVER);
  const layout = phone ? LAYOUT.narrow : LAYOUT.wide;

  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);

  useLayoutEffect(() => {
    if (preview) place(card.current, preview.node);
  }, [preview]);

  const keep = () => clearTimeout(closing.current);
  const hide = () => {
    keep();
    setPreview(null);
    setPointed(null);
  };
  const hideSoon = () => {
    keep();
    closing.current = setTimeout(hide, 250);
  };
  const show = (project, node) => {
    keep();
    setPointed(project);
    if (canHover) setPreview({ project, node });
  };

  // The card is fixed to the screen, so close it on scroll or Escape
  useEffect(() => {
    if (!preview) return;
    const close = () => {
      setPreview(null);
      setPointed(null);
    };
    const onKey = (event) => event.key === "Escape" && close();
    window.addEventListener("scroll", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [preview]);

  useEffect(() => () => clearTimeout(closing.current), []);

  const leaves = categories.flatMap((name) =>
    projects
      .filter((project) => project.category === name)
      .map((project, index) => ({ project, at: layout[name].leaves[index] ?? layout[name].hub }))
  );

  // Python is in too many projects to be a useful link
  const shared = leaves.flatMap((a, i) =>
    leaves
      .slice(i + 1)
      .filter((b) => a.project.tech.some((t) => t !== "Python" && b.project.tech.includes(t)))
      .map((b) => [a, b])
  );

  const dim = (name) => (category === "All" || category === name ? "" : " faded");

  const line = (key, from, to, className) => (
    <line key={key} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} className={className} />
  );

  return (
    <div className="network">
      <p className="hand">
        {canHover ? "point at a project" : "tap a project"} to see everything about it
      </p>

      <div className="web">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {/* shared-skill lines: faint on wide screens, on phones only for the pointed project */}
          {shared.map(([a, b]) => {
            const lit = pointed === a.project || pointed === b.project;
            if (phone && !lit) return null;
            return line(a.project.title + b.project.title, a.at, b.at, lit ? "shared lit" : "shared");
          })}
          {categories.map((name) => line(name, layout.root, layout[name].hub, "trunk" + dim(name)))}
          {leaves.map(({ project, at: point }) =>
            line(project.title, layout[project.category].hub, point, "trunk" + dim(project.category))
          )}
        </svg>

        <button type="button" className="webRoot" style={at(layout.root)} onClick={() => onCategory("All")}>
          My projects
        </button>

        {categories.map((name) => (
            <button
              type="button"
              key={name}
              className={"webHub" + dim(name)}
              style={at(layout[name].hub)}
              aria-pressed={category === name}
              onClick={() => onCategory(category === name ? "All" : name)}
            >
              {name}
            </button>
        ))}

        {leaves.map(({ project, at: point }) => (
            <button
              type="button"
              key={project.title}
              className={"webLeaf" + dim(project.category)}
              style={at(point)}
              onClick={(event) => (canHover ? show(project, event.currentTarget) : setSelected(project))}
              onPointerEnter={(event) => show(project, event.currentTarget)}
              onPointerLeave={hideSoon}
              onFocus={(event) => show(project, event.currentTarget)}
              onBlur={(event) => !card.current?.contains(event.relatedTarget) && hideSoon()}
            >
              {project.title}
            </button>
          ))}
      </div>

      {preview && (
        <div ref={card} className="preview" onPointerEnter={keep} onPointerLeave={hideSoon} onFocus={keep}>
          {renderProject(preview.project)}
        </div>
      )}

      {selected && (
        <dialog
          ref={dialog}
          className="popup"
          aria-label={selected.title}
          onClose={() => setSelected(null)}
          onClick={(event) => event.target === dialog.current && dialog.current.close()}
        >
          <button type="button" className="popupClose" aria-label="Close" onClick={() => dialog.current.close()}>
            ×
          </button>
          {renderProject(selected)}
        </dialog>
      )}
    </div>
  );
}

export default ProjectGraph;

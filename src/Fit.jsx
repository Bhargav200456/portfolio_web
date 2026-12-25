import { useLayoutEffect, useRef } from "react";

// Shows a whole page on one screen: if the content is taller than the space, it is scaled down.
function Fit({ children }) {
  const frame = useRef(null);
  const content = useRef(null);

  useLayoutEffect(() => {
    const update = () => {
      const space = frame.current.clientHeight;
      const height = content.current.offsetHeight;
      const scale = Math.min(1, space / height);
      const top = Math.max(0, (space - height * scale) / 2);
      content.current.style.transform = `translateY(${top}px) scale(${scale})`;
    };

    const observer = new ResizeObserver(update);
    observer.observe(frame.current);
    observer.observe(content.current);
    update();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className="fit">
      <div ref={content} className="fitContent">
        {children}
      </div>
    </div>
  );
}

export default Fit;

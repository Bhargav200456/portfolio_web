import { useEffect, useState } from "react";

const bone = (width, height) => <div className="bone" style={{ width, height }} />;

// Placeholder in the shape of the header and hero. Fades out once `done` is true.
function Skeleton({ done }) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => setGone(true), 500);
    return () => clearTimeout(timer);
  }, [done]);

  if (gone) return null;

  return (
    <div className={done ? "skeleton leaving" : "skeleton"} aria-hidden="true">
      <div className="header">
        <div className="wrap headerRow">
          {bone(130, 24)}
          {bone("35%", 14)}
        </div>
      </div>

      <div className="wrap hero">
        <div className="skeletonText">
          {bone("55%", 14)}
          {bone("90%", 52)}
          {bone("70%", 52)}
          {bone("100%", 18)}
          {bone("95%", 18)}
          {bone("60%", 18)}
          {bone(260, 48)}
        </div>
        <div className="bone skeletonGraph" />
      </div>
    </div>
  );
}

export default Skeleton;

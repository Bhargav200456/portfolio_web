import { useEffect, useState } from "react";

const MIN_MS = 700; // long enough that the skeleton doesn't just flash
const MAX_MS = 3000; // never keep visitors waiting on a slow connection

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// True once the fonts are ready to show.
export default function useReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let ignore = false;

    Promise.all([wait(MIN_MS), Promise.race([document.fonts.ready, wait(MAX_MS)])]).then(() => {
      if (!ignore) setReady(true);
    });

    return () => {
      ignore = true;
    };
  }, []);

  return ready;
}

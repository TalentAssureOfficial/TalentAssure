import { useEffect, useState } from "react";

export default function BreakScreen({ seconds, onDone }) {
  const [t, setT] = useState(seconds);

  useEffect(() => {
    if (t <= 0) {
      onDone();
      return;
    }
    const i = setInterval(() => setT(s => s - 1), 1000);
    return () => clearInterval(i);
  }, [t]);

  return (
    <div className="paper center">
      <h2>Break Time</h2>
      <p>Next section starts in {t}s</p>
    </div>
  );
}

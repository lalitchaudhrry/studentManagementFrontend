import { useEffect, useState } from "react";

// Shown while students load. Free servers sleep, so the first visit can be slow.
export default function LoadMessage({ failed, onRetry }) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (failed) {
    return (
      <div role="alert" className="py-10">
        <p className="mb-4">The students could not be loaded. Check your connection and try again.</p>
        <button className="btn btn-dark" onClick={onRetry}>Try again</button>
      </div>
    );
  }
  return (
    <p role="status" className="py-10">
      {slow ? "The server is waking up. This can take up to a minute." : "Loading students…"}
    </p>
  );
}

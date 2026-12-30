import { useEffect, useRef } from "react";

// The browser's <dialog> gives us focus handling and the Escape key for free
export default function Dialog({ title, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
    >
      <h2 id="dialog-title" className="mb-5 text-3xl">{title}</h2>
      {children}
    </dialog>
  );
}

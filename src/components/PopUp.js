import { useEffect } from "react";

/** Modal dialog. Closes on overlay click, the X button, or Escape. */
const PopUp = ({ title, onClose, children }) => {
  useEffect(() => {
    const closeOnEscape = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-md bg-white p-5 text-gray-800 dark:bg-gray-800 dark:text-red-200"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-2 text-2xl leading-none"
        >
          ×
        </button>
        <h2 className="mb-3 text-xl font-semibold">{title}</h2>
        {children}
      </div>
    </div>
  );
};

export default PopUp;

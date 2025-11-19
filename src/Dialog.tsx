import { usePresence } from "./usePresence";

type DialogProps = {
  open: boolean;
  onOpenChange(open: boolean): void;
};

export function Dialog({ open, onOpenChange }: DialogProps) {
  const presence = usePresence(open);

  if (!presence.isPresent) return null;

  return (
    <div className="DialogOverlay">
      <div
        className="DialogContent"
        ref={presence.ref}
        data-state={open ? "open" : "closed"}
        role="dialog"
        aria-modal="true"
      >
        <h2 className="DialogTitle">Animated dialog</h2>
        <p className="DialogBody">
          This dialog stays mounted just long enough for the exit animation to
          complete before unmounting.
        </p>
        <div className="DialogActions">
          <button
            className="SecondaryButton"
            onClick={() => onOpenChange(false)}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

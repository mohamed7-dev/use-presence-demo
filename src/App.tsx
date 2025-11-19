import React from "react";
import { Dialog } from "./Dialog";

export function App() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="AppRoot">
      <header className="AppHeader">
        <h1>Presence / Exit Animation Demo</h1>
        <p>
          Click the button to open and close the dialog and see the exit
          animation.
        </p>
      </header>

      <button className="TriggerButton" onClick={() => setOpen(true)}>
        Open dialog
      </button>

      <Dialog open={open} onOpenChange={setOpen} />
    </div>
  );
}

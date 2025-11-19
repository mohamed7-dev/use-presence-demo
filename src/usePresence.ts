import React from "react";

type PresenceState = "mounted" | "unmounting" | "unmounted";

export function usePresence(visible: boolean) {
  const [state, setState] = React.useState<PresenceState>(
    visible ? "mounted" : "unmounted"
  );
  const [node, setNode] = React.useState<HTMLElement | null>(null);

  // When visible changes, decide whether to mount or start unmounting
  React.useLayoutEffect(() => {
    if (visible) {
      setState("mounted");
      return;
    }

    // If we're hiding and there's no node yet, just unmount
    if (!node) {
      setState("unmounted");
      return;
    }

    const styles = getComputedStyle(node);
    const hasAnimation = styles.animationName !== "none";

    if (!hasAnimation || styles.display === "none") {
      // No exit animation  unmount immediately
      setState("unmounted");
      return;
    }

    // We have an exit animation  wait for it
    setState("unmounting");
  }, [visible, node]);

  // Listen for animation end during unmounting
  React.useLayoutEffect(() => {
    if (!node) return;
    if (state !== "unmounting") return;

    let timeoutId: number | undefined;

    const handleAnimationEnd = (event: AnimationEvent) => {
      if (event.target !== node) return;

      // Let the animation visually finish before unmounting
      const previousFillMode = node.style.animationFillMode;
      node.style.animationFillMode = "forwards";

      setState("unmounted");

      // Reset after unmount in case node is reused
      timeoutId = window.setTimeout(() => {
        if (node.style.animationFillMode === "forwards") {
          node.style.animationFillMode = previousFillMode;
        }
      });
    };

    node.addEventListener("animationend", handleAnimationEnd);
    node.addEventListener("animationcancel", handleAnimationEnd);

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      node.removeEventListener("animationend", handleAnimationEnd);
      node.removeEventListener("animationcancel", handleAnimationEnd);
    };
  }, [node, state]);

  return {
    isPresent: state !== "unmounted",
    ref: (el: HTMLElement | null) => setNode(el),
  };
}

import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

type Position = { x: number; y: number; focusId?: string };
const STORE = "labs-positions";

function stored(): Array<[string, Position]> {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? "[]");
  } catch {
    return [];
  }
}

/** Whether the browser reopened this document rather than following a link. */
function reopened() {
  const [entry] = performance.getEntriesByType("navigation");
  const type = (entry as PerformanceNavigationTiming | undefined)?.type;
  return type === "reload" || type === "back_forward";
}

/** Keep route transitions separate from query edits, which retain input focus. */
export function Navigation() {
  const location = useLocation();
  const action = useNavigationType();
  const positions = useRef(new Map<string, Position>());
  const save = useRef(() => {});
  const previous = useRef<{ key: string; pathname: string } | null>(null);

  useLayoutEffect(() => {
    const restoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    positions.current = new Map(stored());
    const store = () => {
      // The scroll event of the last movement may still be pending.
      save.current();
      try {
        sessionStorage.setItem(STORE, JSON.stringify([...positions.current]));
      } catch {
        /* Without storage, a reload starts at the top. */
      }
    };
    window.addEventListener("pagehide", store);
    return () => {
      window.removeEventListener("pagehide", store);
      window.history.scrollRestoration = restoration;
    };
  }, []);

  useLayoutEffect(() => {
    const last = previous.current;
    const pathChanged = last !== null && last.pathname !== location.pathname;
    // The first entry of every document has the same key.
    const entry = location.key + location.pathname;
    const saved = positions.current.get(entry);
    const returned = last === null && saved && reopened();
    const focus = (element: HTMLElement | null) => {
      if (!element) return;
      if (
        !element.hasAttribute("tabindex") &&
        !element.matches("a,button,input,select,textarea")
      )
        element.tabIndex = -1;
      element.focus({ preventScroll: true });
    };
    if (pathChanged) {
      const heading = document.querySelector<HTMLElement>("main h1");
      if (action === "POP" && saved) {
        focus(
          (saved.focusId && document.getElementById(saved.focusId)) || heading,
        );
        window.scrollTo(saved.x, saved.y);
      } else {
        focus(heading);
        window.scrollTo(0, 0);
      }
    }
    if (returned) {
      window.scrollTo(saved.x, saved.y);
    } else if (location.hash) {
      try {
        const target = document.getElementById(
          decodeURIComponent(location.hash.slice(1)),
        );
        if (target) {
          focus(target);
          target.scrollIntoView();
        }
      } catch {
        /* Invalid URL escapes do not prevent route navigation. */
      }
    }
    previous.current = { key: location.key, pathname: location.pathname };
    const savePosition = () => {
      positions.current.set(entry, {
        x: window.scrollX,
        y: window.scrollY,
        focusId:
          document.activeElement instanceof HTMLElement
            ? document.activeElement.id || undefined
            : undefined,
      });
      if (positions.current.size > 100)
        positions.current.delete(positions.current.keys().next().value!);
    };
    save.current = savePosition;
    savePosition();
    window.addEventListener("scroll", savePosition, { passive: true });
    document.addEventListener("focusin", savePosition);
    return () => {
      window.removeEventListener("scroll", savePosition);
      document.removeEventListener("focusin", savePosition);
    };
  }, [location.key, location.pathname, location.hash, action]);
  return null;
}

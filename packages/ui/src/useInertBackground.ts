"use client";

import { useEffect } from "react";

/**
 * Make everything behind a modal inert while it is open.
 *
 * Base UI's `modal` hides the rest of the page from assistive technology
 * but does not make it `inert`, so that is implemented here.
 *
 * `inert` is the right primitive and not a substitute for a focus trap:
 * it removes a subtree from the tab order, from the accessibility tree
 * and from pointer events in one attribute, which is exactly the set of
 * things a modal has to take away. A trap that only moves focus back
 * still leaves the background readable to a screen reader and clickable
 * by a mouse.
 *
 * What it marks: every child of `<body>` except the one containing the
 * popup. Portalled popups are body children themselves, so the rule is
 * "everything but the branch I am in" rather than a list of app roots —
 * a list is a thing that goes out of date with the host.
 *
 * A `Toaster` stays available: it is drawn above the dialog and often reports
 * on it. When one sits inside a branch, the branch's other children are marked
 * instead of the branch. It has to be mounted before the dialog opens, which
 * `ToastProvider` takes care of.
 */
export function useInertBackground(active: boolean, popup: Element | null) {
  useEffect(() => {
    if (!active) return;

    const body = document.body;
    const marked: Element[] = [];

    const mark = (parent: Element) => {
      for (const child of Array.from(parent.children)) {
        if (popup && child.contains(popup)) continue;
        // Never fight another modal that got here first.
        if (child.hasAttribute("inert")) continue;
        if (child.matches(".uix-toaster")) continue;
        if (child.querySelector(".uix-toaster")) {
          mark(child);
          continue;
        }
        child.setAttribute("inert", "");
        marked.push(child);
      }
    };
    mark(body);

    return () => {
      for (const child of marked) child.removeAttribute("inert");
    };
  }, [active, popup]);
}

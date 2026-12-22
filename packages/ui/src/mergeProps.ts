"use client";

import { useCallback, type Ref } from "react";

function attach<T>(ref: Ref<T> | undefined, node: T | null): () => void {
  if (typeof ref === "function") {
    const cleanup = ref(node);
    return typeof cleanup === "function" ? cleanup : () => void ref(null);
  }
  if (!ref) return () => {};
  ref.current = node;
  return () => {
    ref.current = null;
  };
}

/** Keeps a component's own ref working when the caller passes one too. */
export function useMergedRef<T>(own: Ref<T>, caller: Ref<T> | undefined) {
  return useCallback(
    (node: T | null) => {
      const detach = [attach(own, node), attach(caller, node)];
      return () => detach.forEach((run) => run());
    },
    [own, caller],
  );
}

/** Runs the caller's handler first; `preventDefault` there skips our own. */
export function relay<E extends { defaultPrevented: boolean }>(
  event: E,
  caller: ((event: E) => void) | undefined,
  own: (event: E) => void,
) {
  caller?.(event);
  if (!event.defaultPrevented) own(event);
}

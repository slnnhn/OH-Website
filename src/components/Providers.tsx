"use client";

import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { setAudience, type Audience } from "@/store/uiSlice";

const AUDIENCE_KEY = "ocula:audience";
const VALID_AUDIENCES: Audience[] = ["users", "care-teams", "organizations"];

/**
 * Redux Provider wrapper. Also rehydrates the persisted audience preference
 * from localStorage on mount and keeps it in sync — reads only happen inside
 * effects to avoid hydration mismatches.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(AUDIENCE_KEY);
      if (stored && VALID_AUDIENCES.includes(stored as Audience)) {
        store.dispatch(setAudience(stored as Audience));
      }
    } catch {
      // localStorage unavailable — preference simply won't persist.
    }
    hydrated.current = true;

    const unsubscribe = store.subscribe(() => {
      if (!hydrated.current) return;
      try {
        const { audience } = store.getState().ui;
        if (audience) {
          window.localStorage.setItem(AUDIENCE_KEY, audience);
        } else {
          window.localStorage.removeItem(AUDIENCE_KEY);
        }
      } catch {
        // Ignore persistence failures.
      }
    });

    return unsubscribe;
  }, []);

  return <Provider store={store}>{children}</Provider>;
}

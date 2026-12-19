"use client";

import { useEffect, useState } from "react";

// Hosted counter (https://abacus.jsn.cam): free, no account, CORS open.
// The key stays alive as long as it is read or hit at least once in 6 months.
const COUNTER = "https://abacus.jasoncameron.dev";
const NAMESPACE = "pg-a7k3q9wz";
const KEY = "visits";

// One visit per browser tab session, so refreshing does not inflate the count.
const SESSION_FLAG = "pg-visit-counted";

function isLocalHost(hostname) {
  return (
    hostname === "localhost" ||
    hostname === "[::1]" ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)
  );
}

export default function VisitCount() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    let cancelled = false;

    let alreadyCounted = false;
    try {
      alreadyCounted = sessionStorage.getItem(SESSION_FLAG) === "1";
    } catch {
      // Storage blocked (private mode etc.) — count the visit anyway.
    }

    // Local dev only reads, so testing never adds visits.
    const shouldHit = !alreadyCounted && !isLocalHost(window.location.hostname);
    const action = shouldHit ? "hit" : "get";

    fetch(`${COUNTER}/${action}/${NAMESPACE}/${KEY}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || typeof data.value !== "number") return;
        setCount(data.value);
        if (shouldHit) {
          try {
            sessionStorage.setItem(SESSION_FLAG, "1");
          } catch {
            // Ignore — worst case this tab counts again on reload.
          }
        }
      })
      .catch(() => {
        // Counter unreachable: show nothing rather than a broken number.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null) return null;

  return <span className="visit-count">{count.toLocaleString("en-US")}</span>;
}

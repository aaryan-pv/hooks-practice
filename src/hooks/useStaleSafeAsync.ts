import { useEffect, useRef, useState } from "react";
import type { AsyncRunStatus } from "../types/timer";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function useStaleSafeAsync() {
  const [status, setStatus] =
    useState<AsyncRunStatus>("idle");

  const [resultLabel, setResultLabel] =
    useState<string | null>(null);

  const [errorMessage, setErrorMessage] =
    useState<string | null>(null);

  const requestIdRef = useRef(0);

 const cancelledRef = useRef(false);

useEffect(() => {
  return () => {
    cancelledRef.current = true;
  };
}, []); 

  const runRequest = async (
    ms: number,
    label: string,
  ) => {
    const requestId = ++requestIdRef.current;

    setStatus("loading");
    setResultLabel(null);
    setErrorMessage(null);

    try {
        console.log("starting request");

await delay(ms);

console.log("finished waiting");

      if (!cancelledRef.current) {
         console.log("blocked by mounted ref");
        return;
      }

      if (requestId !== requestIdRef.current) {console.log("blocked by request id");
        return;
      }
console.log("setting success");

      setStatus("success");
      setResultLabel(label);
    } catch {
      if (!cancelledRef.current) {
        return;
      }

      if (requestId !== requestIdRef.current) {
        return;
      }

      setStatus("error");
      setErrorMessage("Something went wrong");
    }
  };

  const runFast = async () => {
    await runRequest(
      300,
      "Fast response",
    );
  };

  const runSlow = async () => {
    await runRequest(
      2000,
      "Slow response",
    );
  };

  const cancel = () => {
    requestIdRef.current++;

    setStatus("idle");
    setResultLabel(null);
    setErrorMessage(null);
  };

  return {
    status,
    resultLabel,
    errorMessage,
    runFast,
    runSlow,
    cancel,
  };
}
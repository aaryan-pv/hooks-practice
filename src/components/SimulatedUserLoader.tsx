import { useStaleSafeAsync }
  from "../hooks/useStaleSafeAsync";

export function SimulatedUserLoader() {
  const {
    status,
    resultLabel,
    errorMessage,
    runFast,
    runSlow,
    cancel,
  } = useStaleSafeAsync();

  return (
    <div>
      <h2>Simulated Async Demo</h2>

      <button onClick={runFast}>
  Run Fast
</button>

<button onClick={runSlow}>
  Run Slow
</button>

      <button onClick={cancel}>
        Cancel
      </button>

      <hr />

      <p>Status: {status}</p>

      {resultLabel && (
        <p>Result: {resultLabel}</p>
      )}

      {errorMessage && (
        <p>Error: {errorMessage}</p>
      )}
    </div>
  );
}
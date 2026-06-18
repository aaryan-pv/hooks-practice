import { useState } from "react";
import { useFocusOnMount } from "../hooks/useFocusOnMount";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

type FocusableSearchPanelProps = {
  panelTitle: string;
  placeholder?: string;
};

export function FocusableSearchPanel({
  panelTitle,
  placeholder = "Search...",
}: FocusableSearchPanelProps) {
  const [query, setQuery] = useState("");

  const { ref } = useFocusOnMount<HTMLInputElement>();

  useDocumentTitle(`${panelTitle} — Hooks Practice`);

  return (
    <div>
      <h1>{panelTitle}</h1>

      <input
        ref={ref}
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <p>Current Query: {query}</p>
    </div>
  );
}
import { useState, useCallback } from "react";
import { useOnSelectionChange } from "@xyflow/react";

export function SelectionDisplay({ onSelectionChange }) {
  const onChange = useCallback(({ nodes, edges }) => {
    if (nodes.length) {
      onSelectionChange(nodes[0]);
    } else if (edges.length) {
      onSelectionChange(edges[0]);
    }
  }, []);

  useOnSelectionChange({
    onChange,
  });
}

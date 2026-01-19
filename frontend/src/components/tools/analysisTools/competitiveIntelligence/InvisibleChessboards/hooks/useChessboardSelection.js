import * as React from "react";
import { isNode } from "@xyflow/react";

export function useChessboardSelection() {
  const [selection, setSelection] = React.useState(null);

  const handleChangeSelection = (element) => setSelection(element);

  return {
    selection,
    onSelectionChange: handleChangeSelection,
    isNodeSelected: selection ? isNode(selection) : false,
    isEdgeSelected: selection ? !isNode(selection) : false,
  };
}

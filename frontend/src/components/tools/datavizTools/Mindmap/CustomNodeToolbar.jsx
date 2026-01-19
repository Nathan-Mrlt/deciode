import * as React from "react";

import { Button } from "@/components/ui/button";

import { Pencil, Trash2, Bold } from "lucide-react";

import { NodeToolbar } from "@xyflow/react";

export function CustomNodeToolbar({
  nodeId,
  color,
  onColorChange,
  fontStyle,
  onFontStyleChange,
  onDelete,
  onEdit,
}) {
  return (
    <NodeToolbar className="flex gap-2">
      <Button
        size="icon"
        variant="outline"
        className="size-7"
        onClick={() => onColorChange(nodeId)}
      >
        <div className={`size-4 rounded-full border ${color}`}></div>
      </Button>
      <Button
        size="icon"
        variant="outline"
        className="size-7"
        onClick={() => onFontStyleChange(nodeId)}
      >
        <Bold strokeWidth={fontStyle === "normal" ? 2 : 3} />
      </Button>
      <Button size="icon" variant="outline" className="size-7" onClick={onEdit}>
        <Pencil />
      </Button>
      <Button
        size="icon"
        variant="outline"
        className="size-7"
        onClick={() => onDelete(nodeId)}
      >
        <Trash2 />
      </Button>
    </NodeToolbar>
  );
}

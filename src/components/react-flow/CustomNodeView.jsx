import * as React from "react";
import { Handle, Position } from "@xyflow/react";

export function CustomNodeView({ data }) {
  const getColor = () => {
    const colorMap = {
      white: "bg-white",
      blue: "bg-blue-200",
      indigo: "bg-indigo-200",
      pink: "bg-pink-200",
      red: "bg-red-200",
      orange: "bg-orange-200",
      amber: "bg-amber-200",
      emerald: "bg-emerald-200",
    };
    return colorMap[data.color] || "bg-white";
  };

  return (
    <>
      <div className="relative">
        <div className={`p-2 rounded-sm h-auto shadow-sm ${getColor()}`}>
          <p
            className={`text-sm leading-snug ${
              data.fontStyle === "bold" && "font-semibold"
            }`}
          >
            {data.label}
          </p>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Top}
        id="a"
        style={{ opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="target"
        position={Position.Top}
        id="b"
        style={{ opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="source"
        position={Position.Left}
        id="c"
        style={{ opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="d"
        style={{ opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="e"
        style={{ opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="target"
        position={Position.Right}
        id="f"
        style={{ opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="g"
        style={{ opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="target"
        position={Position.Bottom}
        id="h"
        style={{ opacity: 0, pointerEvents: "none" }}
      />
    </>
  );
}

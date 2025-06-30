import * as React from "react";
import { Handle, Position } from "@xyflow/react";
import { CustomNodeToolbar } from "./CustomNodeToolbar";

export function CustomNodeEdit({ data }) {
  const [isEditable, setIsEditable] = React.useState(false);
  const [label, setLabel] = React.useState(data.label);

  const inputRef = React.useRef(null);

  React.useEffect(() => {
    if (isEditable && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditable]);

  const onChange = React.useCallback((evt) => {
    setLabel(evt.target.value);
  }, []);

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

  const handleEdit = () => {
    setIsEditable(true);
  };

  return (
    <>
      <div className="relative">
        <CustomNodeToolbar
          nodeId={data.id}
          color={getColor()}
          onColorChange={data.onColorChange}
          fontStyle={data.fontStyle}
          onFontStyleChange={data.onFontStyleChange}
          onDelete={data.onDelete}
          onEdit={handleEdit}
        />
        <div className={`p-2 rounded-sm h-auto shadow-sm ${getColor()}`}>
          {isEditable ? (
            <input
              ref={inputRef}
              id="text"
              name="text"
              type="text"
              value={label}
              onChange={onChange}
              onBlur={() => {
                data.onLabelChange(data.id, label);
                setIsEditable(false);
              }}
              className={`
            bg-transparent 
            border-none 
            outline-none 
            p-0
            text-sm 
            leading-snug 
            resize-none
            w-auto
            min-w-[1ch]
            ${data.fontStyle === "bold" && "font-semibold"}
          `}
              style={{
                width: `${Math.max(label.length, 1)}ch`,
              }}
              autoFocus
            />
          ) : (
            <p
              className={`text-sm leading-snug ${
                data.fontStyle === "bold" && "font-semibold"
              }`}
            >
              {label}
            </p>
          )}
        </div>
      </div>
      <Handle type="source" position={Position.Top} id="a" />
      <Handle type="target" position={Position.Top} id="b" />
      <Handle type="source" position={Position.Left} id="c" />
      <Handle type="target" position={Position.Left} id="d" />
      <Handle type="source" position={Position.Right} id="e" />
      <Handle type="target" position={Position.Right} id="f" />
      <Handle type="source" position={Position.Bottom} id="g" />
      <Handle type="target" position={Position.Bottom} id="h" />
    </>
  );
}

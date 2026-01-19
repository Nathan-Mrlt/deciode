import * as React from "react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { cn } from "@/lib/utils";

import { X } from "lucide-react";

export function EditableBadge({
  text,
  elementId,
  categoryId,
  onSave,
  onDelete,
  variant = "default",
  className,
  placeholder = "Cliquez pour éditer...",
  isUpdated,
}) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [value, setValue] = React.useState(text);
  const inputRef = React.useRef(null);
  const measureRef = React.useRef(null);

  React.useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  React.useEffect(() => {
    if (!isUpdated) setIsEditing(true);
  }, [isUpdated]);

  // Fonction pour calculer la largeur exacte du texte
  const getTextWidth = (text) => {
    if (!measureRef.current) return 50;
    measureRef.current.textContent = text || placeholder;
    return measureRef.current.offsetWidth + 4; // +4px pour un petit padding
  };

  const handleEdit = () => {
    setValue(text);
    setIsEditing(true);
  };

  const handleSave = () => {
    const trimmedValue = value.trim();
    if (trimmedValue && trimmedValue !== text) {
      onSave(categoryId, elementId, trimmedValue);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setValue(text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSave();
    } else if (e.key === "Escape") {
      e.preventDefault();
      handleCancel();
    }
  };

  const handleBlur = () => {
    handleSave();
  };

  return (
    <>
      {/* Element invisible pour mesurer la largeur */}
      <span
        ref={measureRef}
        className="invisible absolute text-xs font-semibold"
        style={{ top: "-9999px", left: "-9999px" }}
      />
      <Badge
        variant={variant}
        className={cn("cursor-text bg-[#4f4747]", className)}
        onClick={!isEditing ? handleEdit : undefined}
      >
        {isEditing ? (
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            className="bg-transparent border-none outline-none text-inherit font-inherit text-xs font-semibold w-full min-w-0"
            placeholder={placeholder}
            style={{
              width: `${getTextWidth(value)}px`,
              minWidth: "20px",
            }}
          />
        ) : (
          text || placeholder
        )}
        <Button
          variant={"ghost"}
          size="icon"
          className={"size-4 hover:text-[#4f4747]"}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          <X />
        </Button>
      </Badge>
    </>
  );
}

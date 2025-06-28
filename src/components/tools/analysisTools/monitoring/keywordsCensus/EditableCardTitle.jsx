import * as React from "react";

import { cn } from "@/lib/utils";

import { CardTitle } from "@/components/ui/card";

export function EditableCardTitle({
  title,
  categoryId,
  onSave,
  className,
  placeholder = "Cliquez pour éditer...",
}) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [value, setValue] = React.useState(title);
  const inputRef = React.useRef(null);

  React.useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleEdit = () => {
    setValue(title);
    setIsEditing(true);
  };

  const handleSave = () => {
    const trimmedValue = value.trim();
    if (trimmedValue && trimmedValue !== title) {
      onSave(categoryId, trimmedValue);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setValue(title);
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

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        className={cn(
          // Styles identiques au CardTitle
          "font-semibold leading-none tracking-tight",
          "bg-transparent border-none outline-none p-0 m-0",
          "w-full resize-none",
          className
        )}
        placeholder={placeholder}
      />
    );
  }

  return (
    <CardTitle className={cn("cursor-text", className)} onClick={handleEdit}>
      {title || placeholder}
    </CardTitle>
  );
}

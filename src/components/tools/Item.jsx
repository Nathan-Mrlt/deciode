import { useState, useRef, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { X, SquareChevronRight } from "lucide-react";

export function Item({
  id,
  content,
  itemType,
  onUpdate,
  onDelete,
  editMode = true,
}) {
  const [editable, setEditable] = useState(false);
  const [inputContent, setInputContent] = useState(content);

  // 1. Référence vers l'input
  const inputRef = useRef(null);

  // 2. Donne le focus quand editable passe à true
  useEffect(() => {
    if (editable && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editable]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onUpdate(itemType, id, inputContent);
      setEditable(false);
    }
    if (e.key === "Escape") {
      setInputContent(content); // Annule les changements
      setEditable(false);
    }
  };

  //editing
  const editingItem = (
    <>
      <Textarea
        ref={inputRef}
        value={inputContent}
        className="resize-none min-h-[2.5rem] h-auto overflow-hidden py-1 px-2 text-sm focus-visible:ring-1 focus-visible:ring-offset-0"
        onChange={(e) => setInputContent(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          onUpdate(itemType, id, inputContent);
          setEditable(false);
        }}
      />
    </>
  );

  // editable
  const editableItem = (
    <div className="flex justify-between w-full items-center group py-1 px-2 rounded-md hover:bg-gray-100">
      <p className="text-sm leading-snug text-gray-800 flex-grow break-words">
        {content}
      </p>
      <Button
        variant="ghost"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(itemType, id);
        }}
        className="rounded-full h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity"
        size="icon"
      >
        <X size={14} className="text-gray-500 hover:text-gray-700" />
      </Button>
    </div>
  );

  // readOnly
  const readableItem = (
    <div className="flex justify-between w-full items-center group py-1 px-2 rounded-md">
      <p className="text-sm leading-snug text-gray-800 flex-grow break-words">
        {content}
      </p>
    </div>
  );

  const getItem = () => {
    if (editable && editMode) {
      return editingItem;
    } else if (!editable && editMode) {
      return editableItem;
    } else {
      return readableItem;
    }
  };

  return (
    <li
      className={`flex items-start gap-1 rounded-md transition-colors ${
        editable ? "bg-gray-50" : ""
      } ${editMode ? "cursor-pointer" : ""}`}
      onClick={() => {
        if (!editable && editMode) setEditable(true);
      }}
    >
      <SquareChevronRight
        className="h-4 w-4 mt-2 flex-shrink-0 text-gray-500"
        strokeWidth={2}
      />
      <div className="flex-grow">{getItem()}</div>
    </li>
  );
}

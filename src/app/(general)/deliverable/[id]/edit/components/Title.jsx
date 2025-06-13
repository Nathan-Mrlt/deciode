import { useState, useRef, useEffect } from "react";
import { Pencil } from "lucide-react";

import { useAutoResize } from "@/hooks/useAutoResize";

export function DeliverableName({ name, onRename }) {
  const [isEdit, setIsEdit] = useState(false);
  const [newName, setNewName] = useState(name);
  const inputRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (isEdit && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEdit]);

  useAutoResize(textareaRef, newName);

  useEffect(() => {
    setNewName(name);
  }, [name]);

  const handleSave = () => {
    if (newName !== name) onRename(newName);
    setIsEdit(false);
  };

  const handleCancel = () => {
    setNewName(name);
    setIsEdit(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  return (
    <div className="w-full group">
      {isEdit ? (
        <textarea
          ref={inputRef}
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="text-2xl font-bold bg-transparent border-none outline-none focus:outline-none focus:ring-0 p-0 m-0 w-full min-w-0 resize-none overflow-hidden [field-sizing:content]"
          style={{
            fontFamily: "inherit",
            //lineHeight: "inherit",
            letterSpacing: "inherit",
          }}
        />
      ) : (
        <>
          <h1
            className="text-2xl font-bold cursor-text py-0.5 rounded transition-colors inline"
            onClick={() => setIsEdit(true)}
          >
            {name}
          </h1>
          <Pencil
            size={16}
            className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-gray-600 inline align-middle ml-1 mb-1"
            onClick={() => setIsEdit(true)}
          />
        </>
      )}
    </div>
  );
}

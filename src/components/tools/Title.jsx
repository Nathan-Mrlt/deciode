import * as React from "react";

import { useAutoResize } from "@/hooks/useAutoResize";

import { H2 } from "../ui/Typography";

import { Pencil } from "lucide-react";

export function Title({ title, onRename }) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState(title);
  const inputRef = React.useRef(null);
  const textareaRef = React.useRef(null);

  React.useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useAutoResize(textareaRef, newTitle);

  React.useEffect(() => {
    setNewTitle(title);
  }, [title]);

  const handleSave = () => {
    if (newTitle !== title) onRename(newTitle);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setNewTitle(title);
    setIsEditing(false);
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
      {isEditing ? (
        <textarea
          ref={inputRef}
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="text-2xl font-semibold tracking-tight bg-transparent border-none outline-none focus:outline-none focus:ring-0 m-0 w-full min-w-0 resize-none overflow-hidden [field-sizing:content]"
          style={{
            fontFamily: "inherit",
            //lineHeight: "inherit",
            letterSpacing: "inherit",
          }}
        />
      ) : (
        <>
          <H2 className="w-auto inline" onClick={() => setIsEditing(true)}>
            {title}
          </H2>
          {/* <h2
            className="text-xl font-semibold cursor-text py-0.5 rounded transition-colors inline"
            onClick={() => setIsEditing(true)}
          >
            {title}
          </h2> */}
          <Pencil
            size={20}
            className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-gray-600 inline align-middle ml-2 mb-2"
            onClick={() => setIsEditing(true)}
          />
        </>
      )}
    </div>
  );
}

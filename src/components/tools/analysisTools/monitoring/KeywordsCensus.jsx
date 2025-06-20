import * as React from "react";

import { Button } from "@/components/ui/button";
import { Item } from "@/components/tools/Item";
import { Title } from "@/components/tools/Title";
import { EditBar } from "@/components/tools/EditBar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

import { X, CirclePlus, Check, Edit2 } from "lucide-react";

import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import { useAutoSave } from "@/hooks/useAutoSave";
import { generateId } from "@/utils";

function EditableCardTitle({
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

export default function KeywordsCensus({
  id,
  deliverableId,
  editMode,
  isFirst,
  isLast,
  onMoveDown,
  onMoveUp,
  onDelete,
}) {
  const [toolData, setToolData] = React.useState([]);
  const [toolTitle, setToolTitle] = React.useState(null);
  const [dataLoaded, setDataLoaded] = React.useState(false);

  React.useEffect(() => {
    getDeliverableItem(deliverableId, id).then((deliverableItem) => {
      const { title, data } = deliverableItem;
      setToolData(data);
      setToolTitle(title);
      setDataLoaded(true);
    });
  }, []);

  const handleAddCategory = () => {
    const toolDataCopy = [...toolData];
    const name = "Nouvelle catégorie";
    const id = generateId();

    toolDataCopy.push({ id, name, elements: [] });
    setToolData(toolDataCopy);
  };

  const handleRenameCategory = (categoryId, name) => {
    const toolDataCopy = [...toolData];

    const categoryIndex = toolDataCopy.findIndex(
      (category) => category.id === categoryId
    );

    toolDataCopy[categoryIndex].name = name;

    setToolData(toolDataCopy);
  };

  const handleDeleteCategory = (categoryId) => {
    setToolData(toolData.filter((category) => category.id !== categoryId));
  };

  const handleAddElement = (categoryId) => {
    const toolDataCopy = [...toolData];
    const newElementId = generateId();

    const categoryIndex = toolDataCopy.findIndex(
      (category) => category.id === categoryId
    );
    toolDataCopy[categoryIndex].elements.push({
      id: newElementId,
      content: "nouveau mot-clé",
      isUpdated: false,
    });
    setToolData(toolDataCopy);
  };

  const handleUpdateElement = (categoryId, elementId, newContent) => {
    const toolDataCopy = [...toolData];

    const categoryIndex = toolDataCopy.findIndex(
      (category) => category.id === categoryId
    );

    const elementIndex = toolDataCopy[categoryIndex].elements.findIndex(
      (element) => element.id === elementId
    );

    toolDataCopy[categoryIndex].elements[elementIndex].content = newContent;
    toolDataCopy[categoryIndex].elements[elementIndex].isUpdated = true;

    setToolData(toolDataCopy);
  };

  const handleDeleteElement = (categoryId, elementId) => {
    const toolDataCopy = [...toolData];

    const categoryIndex = toolDataCopy.findIndex(
      (category) => category.id === categoryId
    );
    toolDataCopy[categoryIndex].elements = toolDataCopy[
      categoryIndex
    ].elements.filter((element) => element.id !== elementId);
    setToolData(toolDataCopy);
  };

  const handleRenameDeliverableItem = (newTitle) => {
    renameDeliverableItem(deliverableId, id, newTitle).then(() =>
      setToolTitle(newTitle)
    );
  };

  const save = async () => {
    await updateDeliverableItem(deliverableId, id, toolData);
  };

  useAutoSave(save, toolData, dataLoaded);

  return (
    <div className="w-full mt-6">
      {editMode && (
        <EditBar
          deliverableItemId={id}
          isFirst={isFirst}
          isLast={isLast}
          onMoveDown={onMoveDown}
          onMoveUp={onMoveUp}
          onDelete={onDelete}
        />
      )}
      <div className="flex flex-col gap-4">
        {editMode ? (
          <Title title={toolTitle} onRename={handleRenameDeliverableItem} />
        ) : (
          <h2 className="scroll-m-20 text-xl font-semibold tracking-tight mb-2">
            {toolTitle}
          </h2>
        )}
        <div className="w-full flex flex-col gap-2">
          {toolData.map((category) => (
            <Card key={category.id}>
              <CardHeader>
                {editMode ? (
                  <div className="flex flex-row justify-between items-center">
                    <EditableCardTitle
                      title={category.name}
                      categoryId={category.id}
                      onSave={handleRenameCategory}
                    />
                    <div className="flex flex-row gap-2 items-center">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="size-8"
                        onClick={() => handleAddElement(category.id)}
                      >
                        <CirclePlus />
                      </Button>
                      <Button
                        size="icon"
                        variant="secondary"
                        className="size-8"
                        onClick={() => handleDeleteCategory(category.id)}
                      >
                        <X />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <CardTitle>{category.name}</CardTitle>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex flex-row gap-1 flex-wrap">
                  {category.elements.map((element) =>
                    editMode ? (
                      <EditableBadge
                        key={element.id}
                        text={element.content}
                        elementId={element.id}
                        categoryId={category.id}
                        isUpdated={element.isUpdated}
                        onDelete={() =>
                          handleDeleteElement(category.id, element.id)
                        }
                        onSave={handleUpdateElement}
                      />
                    ) : (
                      <Badge key={element.id} className="bg-[#4f4747]">
                        {element.content}
                      </Badge>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {editMode && (
          <Button variant="secondary" onClick={handleAddCategory}>
            Ajouter une catégorie
          </Button>
        )}
      </div>
    </div>
  );
}

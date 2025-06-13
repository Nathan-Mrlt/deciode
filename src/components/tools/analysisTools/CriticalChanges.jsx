import * as React from "react";

import { Button } from "@/components/ui/button";
import { Item } from "../Item";
import { Title } from "../Title";
import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import { useAutoSave } from "@/hooks/useAutoSave";
import { generateId } from "@/utils";

import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";

export default function CriticalChanges({
  id,
  deliverableId,
  editMode,
  isFirst,
  isLast,
  onMoveDown,
  onMoveUp,
  onDelete,
}) {
  const [toolData, setToolData] = React.useState(null);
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

  const handleAddElement = (elementType) => {
    const toolDataCopy = { ...toolData };
    const newElementId = generateId();
    toolDataCopy[elementType].push({
      id: newElementId,
      content: "nouvel élément",
    });
    setToolData(toolDataCopy);
  };

  const handleUpdateElement = (elementType, elementId, newContent) => {
    const toolDataCopy = { ...toolData };

    const index = toolDataCopy[elementType].findIndex(
      (element) => element.id === elementId
    );

    toolDataCopy[elementType][index].content = newContent;

    setToolData(toolDataCopy);
  };

  const handleDeleteElement = (elementType, id) => {
    const toolDataCopy = { ...toolData };
    toolDataCopy[elementType] = toolDataCopy[elementType].filter(
      (element) => element.id !== id
    );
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

  const editBar = (
    <div className="flex flex-row justify-end items-center gap-2 mb-2">
      <Button
        variant="secondary"
        disabled={isFirst}
        size="icon"
        onClick={() => onMoveDown(id)}
      >
        <ChevronUp />
      </Button>
      <Button
        variant="secondary"
        disabled={isLast}
        size="icon"
        onClick={() => onMoveUp(id)}
      >
        <ChevronDown />
      </Button>
      <Button variant="secondary" size="icon" onClick={() => onDelete(id)}>
        <Trash2 />
      </Button>
    </div>
  );

  return (
    <div className="w-full mt-6">
      {editMode && editBar}
      <div className="flex flex-col gap-4">
        {editMode ? (
          <Title title={toolTitle} onRename={handleRenameDeliverableItem} />
        ) : (
          <h2 className="scroll-m-20 text-xl font-semibold tracking-tight mb-2">
            {toolTitle}
          </h2>
        )}
        <div className="bg-background rounded-lg shadow-sm overflow-hidden grid auto-rows-min grid-cols-7 border">
          {/* Cellule vide en haut à gauche */}
          <div className="bg-gray-50 p-3"></div>

          {/* En-têtes supérieurs */}
          <div className="bg-gray-50 text-center col-span-3 p-4 font-semibold border-b border-gray-200">
            Faible degré de maîtrise
          </div>
          <div className="bg-gray-50 text-center col-span-3 p-4 font-semibold border-b border-gray-200">
            Haut degré de maîtrise
          </div>

          {/* En-tête gauche - Différenciation */}
          <div className="bg-gray-50 flex items-center justify-center p-4 font-semibold border-r border-gray-200">
            Haut degré de criticité
          </div>

          <div className="min-h-60 col-span-3 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <ul className="space-y-2 flex-grow">
              {toolData?.lowControlHighImpact.map((element) => (
                <Item
                  key={element.id}
                  id={element.id}
                  content={element.content}
                  itemType="lowControlHighImpact"
                  onUpdate={handleUpdateElement}
                  onDelete={handleDeleteElement}
                  editMode={editMode}
                />
              ))}
            </ul>
            {editMode && (
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() => handleAddElement("lowControlHighImpact")}
              >
                Ajouter
              </Button>
            )}
          </div>

          <div className="min-h-60 col-span-3 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <ul className="space-y-2 flex-grow">
              {toolData?.highControlHighImpact.map((element) => (
                <Item
                  key={element.id}
                  id={element.id}
                  content={element.content}
                  itemType="highControlHighImpact"
                  onUpdate={handleUpdateElement}
                  onDelete={handleDeleteElement}
                  editMode={editMode}
                />
              ))}
            </ul>
            {editMode && (
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() => handleAddElement("highControlHighImpact")}
              >
                Ajouter
              </Button>
            )}
          </div>

          <div className="bg-gray-50 flex items-center justify-center p-4 font-semibold border-r border-gray-200">
            Faible degré de criticité
          </div>

          <div className="min-h-60 col-span-3 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <ul className="space-y-2 flex-grow">
              {toolData?.lowControlLowImpact.map((element) => (
                <Item
                  key={element.id}
                  id={element.id}
                  content={element.content}
                  itemType="lowControlLowImpact"
                  onUpdate={handleUpdateElement}
                  onDelete={handleDeleteElement}
                  editMode={editMode}
                />
              ))}
            </ul>
            {editMode && (
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() => handleAddElement("lowControlLowImpact")}
              >
                Ajouter
              </Button>
            )}
          </div>

          {/* Impasse */}
          <div className="min-h-60 col-span-3 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <ul className="space-y-2 flex-grow">
              {toolData?.highControlLowImpact.map((element) => (
                <Item
                  key={element.id}
                  id={element.id}
                  content={element.content}
                  itemType="highControlLowImpact"
                  onUpdate={handleUpdateElement}
                  onDelete={handleDeleteElement}
                  editMode={editMode}
                />
              ))}
            </ul>
            {editMode && (
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() => handleAddElement("highControlLowImpact")}
              >
                Ajouter
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

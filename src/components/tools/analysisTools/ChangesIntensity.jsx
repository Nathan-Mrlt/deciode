import * as React from "react";
import Image from "next/image";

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

export default function ChangesIntensity({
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
        <div className="w-full flex flex-col gap-4">
          <div className="bg-background overflow-hidden grid auto-rows-min grid-cols-3 gap-2">
            {/* Signaux faibles */}
            <div className="min-h-60 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border rounded-lg">
              <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2 text-center">
                👋 Signaux faibles
              </h3>
              <ul className="space-y-2 flex-grow">
                {toolData?.weak.map((weakItem) => (
                  <Item
                    key={weakItem.id}
                    id={weakItem.id}
                    content={weakItem.content}
                    itemType="weak"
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
                  onClick={() => handleAddElement("weak")}
                >
                  Ajouter
                </Button>
              )}
            </div>
            {/* Tendances émergentes */}
            <div className="min-h-60 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border rounded-lg">
              <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2 text-center">
                📈 Tendances émergentes
              </h3>
              <ul className="space-y-2 flex-grow">
                {toolData?.emerging.map((emergingItem) => (
                  <Item
                    key={emergingItem.id}
                    id={emergingItem.id}
                    content={emergingItem.content}
                    itemType="emerging"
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
                  onClick={() => handleAddElement("emerging")}
                >
                  Ajouter
                </Button>
              )}
            </div>
            {/* Tendances fortes */}
            <div className="min-h-60 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border rounded-lg">
              <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2 text-center">
                📢 Tendances fortes
              </h3>
              <ul className="space-y-2 flex-grow">
                {toolData?.strong.map((strongItem) => (
                  <Item
                    key={strongItem.id}
                    id={strongItem.id}
                    content={strongItem.content}
                    itemType="strong"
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
                  onClick={() => handleAddElement("strong")}
                >
                  Ajouter
                </Button>
              )}
            </div>
          </div>
          <Image
            src="/arrowRight.svg"
            width={1709}
            height={46}
            alt="flèche vers la droite"
          />
          <div className="flex justify-between text-sm">
            <span>Faible</span>
            <span>Niveau d'adoption</span>
            <span>Fort</span>
          </div>
        </div>
      </div>
    </div>
  );
}

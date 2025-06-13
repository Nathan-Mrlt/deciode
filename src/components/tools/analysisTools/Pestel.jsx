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

export default function Pestel({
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
        <div className="w-full">
          <div className="bg-background rounded-lg shadow-sm overflow-hidden grid auto-rows-min grid-cols-3 border">
            {/* Politique */}
            <div className="bg-gray-50 text-center p-4 font-semibold border-b border-r border-gray-200 flex justify-center items-center">
              <p>👨‍💼 Politique</p>
            </div>
            <div className="min-h-40 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border-b lg:border-r col-span-2">
              <ul className="space-y-2 flex-grow">
                {toolData?.political.map((politicalItem) => (
                  <Item
                    key={politicalItem.id}
                    id={politicalItem.id}
                    content={politicalItem.content}
                    itemType="political"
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
                  onClick={() => handleAddElement("political")}
                >
                  Ajouter
                </Button>
              )}
            </div>
            {/* Economique */}
            <div className="bg-gray-50 text-center p-4 font-semibold border-b border-r border-gray-200 flex justify-center items-center">
              <p>💵 Economique</p>
            </div>
            <div className="min-h-40 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border-b lg:border-r col-span-2">
              <ul className="space-y-2 flex-grow">
                {toolData?.economic.map((economicItem) => (
                  <Item
                    key={economicItem.id}
                    id={economicItem.id}
                    content={economicItem.content}
                    itemType="economic"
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
                  onClick={() => handleAddElement("economic")}
                >
                  Ajouter
                </Button>
              )}
            </div>
            {/* Social */}
            <div className="bg-gray-50 text-center p-4 font-semibold border-b border-r border-gray-200 flex justify-center items-center">
              <p>🏥 Social</p>
            </div>
            <div className="min-h-40 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border-b lg:border-r col-span-2">
              <ul className="space-y-2 flex-grow">
                {toolData?.social.map((socialItem) => (
                  <Item
                    key={socialItem.id}
                    id={socialItem.id}
                    content={socialItem.content}
                    itemType="social"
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
                  onClick={() => handleAddElement("social")}
                >
                  Ajouter
                </Button>
              )}
            </div>
            {/* Technologique */}
            <div className="bg-gray-50 text-center p-4 font-semibold border-b border-r border-gray-200 flex justify-center items-center">
              <p>🤖 Technologique</p>
            </div>
            <div className="min-h-40 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border-b lg:border-r col-span-2">
              <ul className="space-y-2 flex-grow">
                {toolData?.technology.map((technologyItem) => (
                  <Item
                    key={technologyItem.id}
                    id={technologyItem.id}
                    content={technologyItem.content}
                    itemType="technology"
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
                  onClick={() => handleAddElement("technology")}
                >
                  Ajouter
                </Button>
              )}
            </div>
            {/* Environnemental */}
            <div className="bg-gray-50 text-center p-4 font-semibold border-b border-r border-gray-200 flex justify-center items-center">
              <p>🌍 Environnemental</p>
            </div>
            <div className="min-h-40 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border-b lg:border-r col-span-2">
              <ul className="space-y-2 flex-grow">
                {toolData?.environment.map((environmentItem) => (
                  <Item
                    key={environmentItem.id}
                    id={environmentItem.id}
                    content={environmentItem.content}
                    itemType="environment"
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
                  onClick={() => handleAddElement("environment")}
                >
                  Ajouter
                </Button>
              )}
            </div>
            {/* Légal */}
            <div className="bg-gray-50 text-center p-4 font-semibold border-b border-r border-gray-200 flex justify-center items-center">
              <p>⚖️ Légal</p>
            </div>
            <div className="min-h-40 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border-b lg:border-r col-span-2">
              <ul className="space-y-2 flex-grow">
                {toolData?.legal.map((legalItem) => (
                  <Item
                    key={legalItem.id}
                    id={legalItem.id}
                    content={legalItem.content}
                    itemType="legal"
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
                  onClick={() => handleAddElement("legal")}
                >
                  Ajouter
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

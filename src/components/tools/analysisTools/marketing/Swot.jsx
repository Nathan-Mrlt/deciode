import * as React from "react";

import { Button } from "@/components/ui/button";
import { Item } from "@/components/tools/Item";
import { Title } from "@/components/tools/Title";
import { EditBar } from "@/components/tools/EditBar";

import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import { useAutoSave } from "@/hooks/useAutoSave";
import { generateId } from "@/utils";

export default function Swot({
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
        <div className="w-full">
          <div className="bg-background rounded-lg shadow-sm overflow-hidden grid auto-rows-min grid-cols-1 lg:grid-cols-2 border">
            {/* Forces */}
            <div className="min-h-60 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border-b lg:border-r">
              <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2 text-center">
                👍 Forces
              </h3>
              <ul className="space-y-2 flex-grow">
                {toolData?.strenghts.map((strenght) => (
                  <Item
                    key={strenght.id}
                    id={strenght.id}
                    content={strenght.content}
                    itemType="strenghts"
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
                  onClick={() => handleAddElement("strenghts")}
                >
                  Ajouter
                </Button>
              )}
            </div>

            {/* Faiblesses */}
            <div className="min-h-60 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 border-b">
              <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2 text-center">
                👎 Faiblesses
              </h3>
              <ul className="space-y-2 flex-grow">
                {toolData?.weaknesses.map((weakness) => (
                  <Item
                    key={weakness.id}
                    id={weakness.id}
                    content={weakness.content}
                    itemType="weaknesses"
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
                  onClick={() => handleAddElement("weaknesses")}
                >
                  Ajouter
                </Button>
              )}
            </div>

            {/* Opportunités */}
            <div className="min-h-60 p-4 flex flex-col justify-between transition-all hover:bg-gray-50 lg:border-r">
              <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2 text-center">
                📈 Opportunités
              </h3>
              <ul className="space-y-2 flex-grow">
                {toolData?.opportunities.map((opportunity) => (
                  <Item
                    key={opportunity.id}
                    id={opportunity.id}
                    content={opportunity.content}
                    itemType="opportunities"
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
                  onClick={() => handleAddElement("opportunities")}
                >
                  Ajouter
                </Button>
              )}
            </div>

            {/* Menaces */}
            <div className="min-h-60 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
              <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2 text-center">
                ⚠️ Menaces
              </h3>
              <ul className="space-y-2 flex-grow">
                {toolData?.threats.map((threat) => (
                  <Item
                    key={threat.id}
                    id={threat.id}
                    content={threat.content}
                    itemType="threats"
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
                  onClick={() => handleAddElement("threats")}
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

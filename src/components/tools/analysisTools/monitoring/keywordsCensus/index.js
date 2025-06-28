import * as React from "react";

import { Button } from "@/components/ui/button";
import { Title } from "@/components/tools/Title";
import { EditBar } from "@/components/tools/EditBar";
import { Badge } from "@/components/ui/badge";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

import { X, CirclePlus } from "lucide-react";

import { EditableCardTitle } from "./EditableCardTitle";
import { EditableBadge } from "./EditableBadge";

import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import { useAutoSave } from "@/hooks/useAutoSave";
import { generateId } from "@/utils";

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
  }, [id, deliverableId]);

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

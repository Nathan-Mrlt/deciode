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

export default function IntentionCapacity({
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
          <div className="bg-gray-50 text-center col-span-2 p-4 font-semibold border-b border-gray-200">
            Intention crédible
          </div>
          <div className="bg-gray-50 text-center col-span-2 p-4 font-semibold border-b border-gray-200">
            Intention non crédible
          </div>
          <div className="bg-gray-50 text-center col-span-2 p-4 font-semibold border-b border-gray-200">
            Pas d'intention
          </div>

          {/* En-tête gauche - Capacité crédible */}
          <div className="bg-gray-50 flex items-center justify-center p-4 font-semibold border-r border-gray-200">
            Capacité crédible
          </div>

          {/* Quadrants principaux */}
          {/* Spécialisation */}
          <div className="min-h-60 col-span-2 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2">
              Menace réelle
            </h3>
            <ul className="space-y-2 flex-grow">
              {toolData?.realThreats.map((realThreat) => (
                <Item
                  key={realThreat.id}
                  id={realThreat.id}
                  content={realThreat.content}
                  itemType="realThreats"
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
                onClick={() => handleAddElement("realThreats")}
              >
                Ajouter
              </Button>
            )}
          </div>

          {/* Fragmentation */}
          <div className="min-h-60 col-span-2 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2">
              Dissimulation, lacunes
            </h3>
            <ul className="space-y-2 flex-grow">
              {toolData?.deceptions.map((deception) => (
                <Item
                  key={deception.id}
                  id={deception.id}
                  content={deception.content}
                  itemType="deceptions"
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
                onClick={() => handleAddElement("deceptions")}
              >
                Ajouter
              </Button>
            )}
          </div>

          {/* Fragmentation */}
          <div className="min-h-60 col-span-2 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2">
              Entente, intention à venir
            </h3>
            <ul className="space-y-2 flex-grow">
              {toolData?.futureIntents.map((futureIntent) => (
                <Item
                  key={futureIntent.id}
                  id={futureIntent.id}
                  content={futureIntent.content}
                  itemType="futureIntents"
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
                onClick={() => handleAddElement("futureIntents")}
              >
                Ajouter
              </Button>
            )}
          </div>

          {/* En-tête gauche - Pas de différenciation */}
          <div className="bg-gray-50 flex items-center justify-center p-4 font-semibold border-r border-gray-200">
            Capacité non crédible
          </div>

          {/* Volume */}
          <div className="min-h-60 col-span-2 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2">
              Développement secret, leurre
            </h3>
            <ul className="space-y-2 flex-grow">
              {toolData?.covertDevs.map((covertDev) => (
                <Item
                  key={covertDev.id}
                  id={covertDev.id}
                  content={covertDev.content}
                  itemType="covertDevs"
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
                onClick={() => handleAddElement("covertDevs")}
              >
                Ajouter
              </Button>
            )}
          </div>

          {/* Impasse */}
          <div className="min-h-60 col-span-2 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2">
              Absence
            </h3>
            <ul className="space-y-2 flex-grow">
              {toolData?.absences.map((absence) => (
                <Item
                  key={absence.id}
                  id={absence.id}
                  content={absence.content}
                  itemType="absences"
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
                onClick={() => handleAddElement("absences")}
              >
                Ajouter
              </Button>
            )}
          </div>

          {/* Impasse */}
          <div className="min-h-60 col-span-2 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2">
              Faible menace
            </h3>
            <ul className="space-y-2 flex-grow">
              {toolData?.weakThreats.map((weakThreat) => (
                <Item
                  key={weakThreat.id}
                  id={weakThreat.id}
                  content={weakThreat.content}
                  itemType="weakThreats"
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
                onClick={() => handleAddElement("weakThreats")}
              >
                Ajouter
              </Button>
            )}
          </div>

          {/* En-tête gauche - Pas de différenciation */}
          <div className="bg-gray-50 flex items-center justify-center p-4 font-semibold border-r border-gray-200">
            Pas de capacité
          </div>

          {/* Volume */}
          <div className="min-h-60 col-span-2 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2">
              Leurre, partenariat
            </h3>
            <ul className="space-y-2 flex-grow">
              {toolData?.potentialPartners.map((potentialPartner) => (
                <Item
                  key={potentialPartner.id}
                  id={potentialPartner.id}
                  content={potentialPartner.content}
                  itemType="potentialPartners"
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
                onClick={() => handleAddElement("potentialPartners")}
              >
                Ajouter
              </Button>
            )}
          </div>

          {/* Impasse */}
          <div className="min-h-60 col-span-2 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2">
              Très faible
            </h3>
            <ul className="space-y-2 flex-grow">
              {toolData?.veryWeaks.map((veryWeak) => (
                <Item
                  key={veryWeak.id}
                  id={veryWeak.id}
                  content={veryWeak.content}
                  itemType="veryWeaks"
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
                onClick={() => handleAddElement("veryWeaks")}
              >
                Ajouter
              </Button>
            )}
          </div>

          {/* Impasse */}
          <div className="min-h-60 col-span-2 p-4 flex flex-col justify-between transition-all hover:bg-gray-50">
            <h3 className="font-semibold py-2 text-sm uppercase text-gray-800 border-b border-gray-200 mb-2">
              Absence de menace
            </h3>
            <ul className="space-y-2 flex-grow">
              {toolData?.noThreats.map((noThreat) => (
                <Item
                  key={noThreat.id}
                  id={noThreat.id}
                  content={noThreat.content}
                  itemType="noThreats"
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
                onClick={() => handleAddElement("noThreats")}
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

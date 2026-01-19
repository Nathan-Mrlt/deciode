import * as React from "react";

import { NewThreatDialog } from "./NewThreatDialog";
import { ThreatsModelTable } from "./ThreatsModelTable";
import { CriticityGrid } from "./CriticityGrid";
import { EditBar } from "@/components/tools/EditBar";
import { H2 } from "@/components/ui/Typography";

import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import { useAutoSave } from "@/hooks/useAutoSave";

import { generateId } from "@/utils";

export default function OpSecAudit({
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

  const handleRenameDeliverableItem = (newTitle) => {
    renameDeliverableItem(deliverableId, id, newTitle).then(() =>
      setToolTitle(newTitle)
    );
  };

  const handleAddThreat = (data) => {
    const index = toolData.length + 1;
    const id = generateId();
    setToolData([...toolData, { id, index, ...data }]);
  };

  const handleChangeThreat = (id, data) => {
    const toolDataCopy = [...toolData];

    const index = toolDataCopy.findIndex((element) => element.id === id);

    toolDataCopy[index] = data;

    setToolData(toolDataCopy);
  };

  const handleDeleteThreat = (id) => {
    const toolDataFiltered = toolData.filter((element) => element.id !== id);

    setToolData(
      toolDataFiltered.map((element, i) => {
        return { ...element, index: i + 1 };
      })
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
      <div className="w-full flex flex-col gap-4">
        <H2>Modèle des menaces</H2>
        <ThreatsModelTable
          data={toolData}
          editMode={editMode}
          onAddThreat={handleAddThreat}
          onChangeThreat={handleChangeThreat}
          onDeleteThreat={handleDeleteThreat}
        />
        <H2>Grille de criticité</H2>
        <CriticityGrid data={toolData} />
      </div>
    </div>
  );
}

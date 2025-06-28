import * as React from "react";

import { Title } from "@/components/tools/Title";
import { EditBar } from "@/components/tools/EditBar";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import { useAutoSave } from "@/hooks/useAutoSave";
import { cn } from "@/lib/utils";

const colors = {
  low: {
    background: "bg-green-300",
    border: "border-green-400",
  },
  toWatch: {
    background: "bg-yellow-300",
    border: "border-yellow-400",
  },
  toDecrease: {
    background: "bg-orange-300",
    border: "border-orange-400",
  },
  priority: {
    background: "bg-red-300",
    border: "border-red-400",
  },
};

const criticityLabels = {
  priority: "Risque prioritaire",
  toDecrease: "Risque à diminuer",
  toWatch: "Risque à surveiller",
  low: "Risque faible",
};

export default function RiskPerimeter({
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
          {toolData && (
            <div className="bg-background rounded-md shadow-sm overflow-hidden grid auto-rows-min grid-cols-3 border">
              <div
                className={cn(
                  "col-span-3 flex justify-center items-center py-2 border rounded-t-md",
                  colors[toolData?.criticity].background
                )}
              >
                {editMode ? (
                  <Select
                    value={toolData?.criticity}
                    onValueChange={(value) =>
                      setToolData({ ...toolData, criticity: value })
                    }
                  >
                    <SelectTrigger
                      className={cn(
                        "border-0 shadow-none hover:border-2 text-md font-semibold",
                        colors[toolData?.criticity].border
                      )}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="w-full">
                      <SelectItem value="priority">
                        Risque prioritaire
                      </SelectItem>
                      <SelectItem value="toDecrease">
                        Risque à diminuer
                      </SelectItem>
                      <SelectItem value="toWatch">
                        Risque à surveiller
                      </SelectItem>
                      <SelectItem value="low">Risque faible</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-md font-semibold px-3 py-2">
                    {criticityLabels[toolData?.criticity]}
                  </p>
                )}
              </div>
              <div className="col-span-1 flex justify-center items-center border bg-gray-50">
                <p className="font-semibold text-sm">Sécuriser quoi ?</p>
              </div>
              <div className="col-span-2 border">
                {editMode ? (
                  <Textarea
                    value={toolData?.what}
                    onChange={(e) =>
                      setToolData({ ...toolData, what: e.target.value })
                    }
                    className="field-sizing-content resize-none py-1.75 border-none shadow-none rounded-none focus-visible:ring-0"
                  />
                ) : (
                  <p className="w-full px-3 py-1.75 text-sm">
                    {toolData?.what}
                  </p>
                )}
              </div>
              <div className="col-span-1 flex justify-center items-center border bg-gray-50">
                <p className="font-semibold text-sm">Contre qui ?</p>
              </div>
              <div className="col-span-2 border">
                {editMode ? (
                  <Textarea
                    value={toolData?.who}
                    onChange={(e) =>
                      setToolData({ ...toolData, who: e.target.value })
                    }
                    className="field-sizing-content resize-none py-1.75 border-none shadow-none rounded-none focus-visible:ring-0"
                  />
                ) : (
                  <p className="w-full px-3 py-1.75 text-sm">{toolData?.who}</p>
                )}
              </div>
              <div className="col-span-1 flex justify-center items-center border bg-gray-50">
                <p className="font-semibold text-sm">Où ?</p>
              </div>
              <div className="col-span-2 border">
                {editMode ? (
                  <Textarea
                    value={toolData?.where}
                    onChange={(e) =>
                      setToolData({ ...toolData, where: e.target.value })
                    }
                    className="field-sizing-content resize-none py-1.75 border-none shadow-none rounded-none focus-visible:ring-0"
                  />
                ) : (
                  <p className="w-full px-3 py-1.75 text-sm">
                    {toolData?.where}
                  </p>
                )}
              </div>
              <div className="col-span-1 flex justify-center items-center border bg-gray-50">
                <p className="font-semibold text-sm">Gravité</p>
              </div>
              <div className="col-span-2 border">
                {editMode ? (
                  <Textarea
                    value={toolData?.severity}
                    onChange={(e) =>
                      setToolData({ ...toolData, severity: e.target.value })
                    }
                    className="field-sizing-content resize-none py-1.75 border-none shadow-none rounded-none focus-visible:ring-0"
                  />
                ) : (
                  <p className="w-full px-3 py-1.75 text-sm">
                    {toolData?.severity}
                  </p>
                )}
              </div>
              <div className="col-span-1 flex justify-center items-center border bg-gray-50">
                <p className="font-semibold text-sm">Probabilité</p>
              </div>
              <div className="col-span-2 border">
                {editMode ? (
                  <Textarea
                    value={toolData?.probability}
                    onChange={(e) =>
                      setToolData({ ...toolData, probability: e.target.value })
                    }
                    className="field-sizing-content resize-none py-1.75 border-none shadow-none rounded-none focus-visible:ring-0"
                  />
                ) : (
                  <p className="w-full px-3 py-1.75 text-sm">
                    {toolData?.probability}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

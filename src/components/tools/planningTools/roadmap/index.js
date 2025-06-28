import * as React from "react";

import { CheckIcon, ChevronDownIcon, Hourglass, Ellipsis } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Title } from "@/components/tools/Title";
import { EditBar } from "@/components/tools/EditBar";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { NewItemDialog } from "./NewItemDialog";
import { ItemEditionDialog } from "./ItemEditionDialog";

import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import { useAutoSave } from "@/hooks/useAutoSave";
import { generateId, formatDate } from "@/utils";

import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/ui/timeline";

function ConditionalTimelineIndicator({ status }) {
  switch (status) {
    case "pending":
      return (
        <TimelineIndicator className="bg-[#777764] border-none timeline-item:text-primary-foreground flex size-6 items-center justify-center timeline-item:border-none group-data-[orientation=vertical]/timeline:-left-7">
          <Hourglass className="text-white" size={16} />
        </TimelineIndicator>
      );
    case "done":
      return (
        <TimelineIndicator className="bg-[#4f4747] border-none timeline-item:text-primary-foreground flex size-6 items-center justify-center timeline-item:border-none group-data-[orientation=vertical]/timeline:-left-7">
          <CheckIcon className="text-white" size={16} />
        </TimelineIndicator>
      );
    default:
      return (
        <TimelineIndicator className="group-data-completed/timeline-item:bg-primary group-data-completed/timeline-item:text-primary-foreground flex size-6 items-center justify-center group-data-completed/timeline-item:border-none group-data-[orientation=vertical]/timeline:-left-7"></TimelineIndicator>
      );
  }
}

export default function Roadmap({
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
      setToolData(
        data.map((element) => {
          return { ...element, date: new Date(element.date) };
        })
      );
      setToolTitle(title);
      setDataLoaded(true);
    });
  }, []);

  const handleAddElement = (itemData) => {
    const toolDataCopy = [...toolData];
    const newElementId = generateId();
    toolDataCopy.push({
      id: newElementId,
      ...itemData,
    });
    setToolData(toolDataCopy.sort((a, b) => a.date - b.date));
  };

  const handleUpdateElement = (elementId, newContent) => {
    const toolDataCopy = [...toolData];

    const index = toolDataCopy.findIndex((element) => element.id === elementId);

    toolDataCopy[index] = newContent;

    setToolData(toolDataCopy.sort((a, b) => a.date - b.date));
  };

  const handleDeleteElement = (elementId) => {
    const toolDataFiltered = toolData.filter(
      (element) => element.id !== elementId
    );
    setToolData(toolDataFiltered);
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
        <Timeline defaultValue={0}>
          {toolData.map((item) => (
            <TimelineItem
              key={item.id}
              step={item.id}
              className="group-data-[orientation=vertical]/timeline:ms-10"
            >
              <TimelineHeader>
                <TimelineSeparator className="group-data-[orientation=vertical]/timeline:-left-7 group-data-[orientation=vertical]/timeline:h-[calc(100%-1.5rem-0.25rem)] group-data-[orientation=vertical]/timeline:translate-y-6.5" />
                <div className="flex flex-row justify-between">
                  <TimelineDate>{formatDate(item.date)}</TimelineDate>
                  {editMode && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-6">
                          <Ellipsis />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <ItemEditionDialog
                          itemData={item}
                          onSave={handleUpdateElement}
                        />
                        <DropdownMenuItem
                          variant="destructive"
                          onSelect={() => handleDeleteElement(item.id)}
                        >
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>

                <TimelineTitle>{item.title}</TimelineTitle>
                <ConditionalTimelineIndicator status={item.status} />
              </TimelineHeader>
              <TimelineContent>{item.description}</TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
        {editMode && <NewItemDialog onSave={handleAddElement} />}
      </div>
    </div>
  );
}

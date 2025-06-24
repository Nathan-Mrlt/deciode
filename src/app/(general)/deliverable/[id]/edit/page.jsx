"use client";

import { useParams, useRouter } from "next/navigation";

import { Trash2, Eye } from "lucide-react";

import { DeliverableName } from "./components/Title";
import { NewToolDialog } from "./components/NewToolDialog";
import { Button } from "@/components/ui/button";
import ToolRenderer from "@/components/tools/ToolRenderer";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { useTabs } from "@/hooks/useTabs";
import { useDeliverable } from "../useDeliverable";
import { useEvents } from "../useEvents";

import EventsTimeline from "../components/EventsTimeline";
import { NewEventDialog } from "@/app/(general)/deliverable/[id]/edit/components/NewEventDialog";

import { SettingsDialog } from "./components/SettingsDialog";

export default function EditDeliverablePage() {
  const router = useRouter();
  const { id } = useParams();
  const [tabs, onTabsChange] = useTabs("deliverable");

  const {
    deliverableName,
    deliverableItems,
    onRenameDeliverable,
    onDeleteDeliverable,
    onAddItem,
    onMoveUpItem,
    onMoveDownItem,
    onDeleteItem,
  } = useDeliverable(id, tabs);

  const [events, { onAddEvent, onChangeEvent, onDeleteEvent }] = useEvents(
    id,
    tabs
  );

  return (
    <main className="flex-1 overflow-y-auto bg-neutral-50 p-4">
      <div className="w-full md:w-9/10 lg:w-2/3 max-w-4xl rounded-sm m-auto mb-4 flex flex-row justify-between items-center">
        <Tabs value={tabs} onValueChange={onTabsChange}>
          <TabsList>
            <TabsTrigger value="deliverable">Livrable</TabsTrigger>
            <TabsTrigger value="events">Évènements</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex gap-2">
          {tabs === "deliverable" ? (
            <>
              <NewToolDialog onValidate={onAddItem} />
              <Button
                variant="outline"
                size="icon"
                onClick={() => router.push(`/deliverable/${id}`)}
              >
                <Eye />
              </Button>
              <SettingsDialog deliverableId={id} />
              <Button
                variant="destructive"
                size="icon"
                onClick={() =>
                  onDeleteDeliverable().then(() => router.push("/"))
                }
              >
                <Trash2 />
              </Button>
            </>
          ) : (
            <NewEventDialog onSave={onAddEvent} />
          )}
        </div>
      </div>
      <div className="w-full md:w-9/10 lg:w-2/3 max-w-4xl bg-white shadow-md rounded-sm min-h-100 flex flex-col items-center m-auto p-8">
        <DeliverableName
          name={deliverableName}
          onRename={onRenameDeliverable}
        />
        <div className="w-full">
          {tabs === "deliverable" &&
            deliverableItems.map((deliverableItem, i) => (
              <ToolRenderer
                key={deliverableItem._id}
                id={deliverableItem._id}
                deliverableId={id}
                type={deliverableItem.itemType}
                onMoveDown={onMoveDownItem}
                onMoveUp={onMoveUpItem}
                onDelete={onDeleteItem}
                isFirst={i === 0}
                isLast={i === deliverableItems.length - 1}
              />
            ))}
          {tabs === "events" && (
            <EventsTimeline
              events={events}
              editMode
              onUpdateEvent={onChangeEvent}
              onDeleteEvent={onDeleteEvent}
            />
          )}
        </div>
      </div>
    </main>
  );
}

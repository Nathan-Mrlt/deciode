"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Trash2, Eye, SquarePlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DeliverableName } from "./components/Title";
import ToolRenderer from "@/components/tools/ToolRenderer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NewToolDialog } from "./components/NewToolDialog";

import {
  getDeliverable,
  renameDeliverable,
  deleteDeliverable,
  addDeliverableItem,
  deleteDeliverableItem,
  updateItemsOrder,
  getEvents,
  addEvent,
  updateEvent,
  deleteEvent,
  updateThumbnail,
  deleteThumbnail,
} from "@/services";

import { useAutoSave } from "@/hooks/useAutoSave";

import EventsTimeline from "@/components/events/EventsTimeline";
import { NewEventDialog } from "@/components/events/NewEventDialog";

import { SettingsDialog } from "./components/SettingsDialog";

export default function EditDeliverablePage() {
  const router = useRouter();
  const { id } = useParams();
  const [deliverableName, setDeliverableName] = useState("");
  const [deliverableItems, setDeliverableItems] = useState([]);
  const [deliverableThumbnail, setDeliverableThumbnail] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [tabsValue, setTabsValue] = useState("deliverable");
  const [events, setEvents] = useState([]);

  useEffect(() => {
    tabsValue === "deliverable"
      ? getDeliverable(id).then((deliverable) => {
          const { name, deliverableItems, thumbnail } = deliverable;
          setDeliverableName(name);
          setDeliverableItems(deliverableItems);
          thumbnail && setDeliverableThumbnail(thumbnail);
          setDataLoaded(true);
        })
      : getEvents(id).then((eventsCollected) => setEvents(eventsCollected));
  }, [tabsValue]);

  const handleRenameDeliverable = (newName) => {
    renameDeliverable(id, newName).then((data) => {
      const { name } = data;
      setDeliverableName(name);
    });
  };

  const handleDeleteDeliverable = () => {
    deleteDeliverable(id).then(() => router.push("/"));
  };

  const handleMoveUpItem = (deliverableItemId) => {
    const i = deliverableItems.findIndex(
      (deliverableItem) => deliverableItem._id === deliverableItemId
    );
    const deliverableItemsCopy = [...deliverableItems];
    const itemsSliceReversed = deliverableItemsCopy.slice(i, i + 2).reverse();
    console.log(itemsSliceReversed);
    deliverableItemsCopy.splice(i, 2, ...itemsSliceReversed);

    setDeliverableItems(deliverableItemsCopy);
  };

  const handleMoveDownItem = (deliverableItemId) => {
    const i = deliverableItems.findIndex(
      (deliverableItem) => deliverableItem._id === deliverableItemId
    );
    const deliverableItemsCopy = [...deliverableItems];
    const itemsSliceReversed = deliverableItemsCopy
      .slice(i - 1, i + 1)
      .reverse();
    deliverableItemsCopy.splice(i - 1, 2, ...itemsSliceReversed);

    setDeliverableItems(deliverableItemsCopy);
  };

  const handleAddItem = (itemType) => {
    addDeliverableItem(id, itemType).then((newDeliverableItem) =>
      setDeliverableItems([...deliverableItems, newDeliverableItem])
    );
  };

  const handleDeleteItem = (deliverableItemId) => {
    deleteDeliverableItem(id, deliverableItemId).then(() => {
      const deliverableItemsCopy = deliverableItems.filter(
        (deliverableItem) => deliverableItem._id !== deliverableItemId
      );
      setDeliverableItems(deliverableItemsCopy);
    });
  };

  const handleAddEvent = (eventData) => {
    addEvent(id, eventData).then((newEvent) =>
      setEvents([newEvent, ...events])
    );
  };

  const handleUpdateEvent = (eventId, eventData) => {
    updateEvent(id, eventId, eventData).then(() => {
      const { title, description, interest } = eventData;
      const eventsCopy = [...events];
      const eventIndex = eventsCopy.findIndex((event) => event._id === eventId);

      eventsCopy[eventIndex] = {
        ...eventsCopy[eventIndex],
        title,
        description,
        interest,
      };

      setEvents(eventsCopy);
    });
  };

  const handleDeleteEvent = (eventId) => {
    deleteEvent(id, eventId).then(() =>
      setEvents(events.filter((event) => event._id !== eventId))
    );
  };

  const handleUpdateThumbnail = (formData) => {
    updateThumbnail(id, formData).then((thumbnail) =>
      setDeliverableThumbnail(thumbnail)
    );
  };

  const handleDeleteThumbnail = () => {
    deleteThumbnail(id).then(() => setDeliverableThumbnail(null));
  };

  const save = async () => {
    const deliverablesItemsId = deliverableItems.map(
      (deliverableItem) => deliverableItem._id
    );
    await updateItemsOrder(id, deliverablesItemsId);
  };

  useAutoSave(save, deliverableItems, dataLoaded);

  return (
    <main className="flex-1 overflow-y-auto bg-neutral-50 p-4">
      <div className="w-full md:w-9/10 lg:w-2/3 max-w-4xl rounded-sm m-auto mb-4 flex flex-row justify-between items-center">
        <Tabs value={tabsValue} onValueChange={(value) => setTabsValue(value)}>
          <TabsList>
            <TabsTrigger value="deliverable">Livrable</TabsTrigger>
            <TabsTrigger value="events">Évènements</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex gap-2">
          {tabsValue === "deliverable" ? (
            <>
              <NewToolDialog onValidate={handleAddItem} />
              <Button
                variant="outline"
                size="icon"
                onClick={() => router.push(`/deliverable/${id}`)}
              >
                <Eye />
              </Button>
              <SettingsDialog
                thumbnail={deliverableThumbnail}
                onUpdateThumbnail={handleUpdateThumbnail}
                onDeleteThumbnail={handleDeleteThumbnail}
              />
              <Button
                variant="destructive"
                size="icon"
                onClick={handleDeleteDeliverable}
              >
                <Trash2 />
              </Button>
            </>
          ) : (
            <NewEventDialog onSave={handleAddEvent} />
          )}
        </div>
      </div>
      <div className="w-full md:w-9/10 lg:w-2/3 max-w-4xl bg-white shadow-md rounded-sm min-h-100 flex flex-col items-center m-auto p-8">
        <DeliverableName
          name={deliverableName}
          onRename={handleRenameDeliverable}
        />
        <div className="w-full">
          {tabsValue === "deliverable" &&
            deliverableItems.map((deliverableItem, i) => (
              <ToolRenderer
                key={deliverableItem._id}
                id={deliverableItem._id}
                deliverableId={id}
                type={deliverableItem.itemType}
                onMoveDown={handleMoveDownItem}
                onMoveUp={handleMoveUpItem}
                onDelete={handleDeleteItem}
                isFirst={i === 0}
                isLast={i === deliverableItems.length - 1}
              />
            ))}
          {tabsValue === "events" && (
            <EventsTimeline
              events={events}
              editMode
              onUpdateEvent={handleUpdateEvent}
              onDeleteEvent={handleDeleteEvent}
            />
          )}
        </div>
      </div>
    </main>
  );
}

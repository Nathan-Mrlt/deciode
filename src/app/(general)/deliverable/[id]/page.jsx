"use client";

import { useParams } from "next/navigation";
import { SquarePen } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ToolRenderer from "@/components/tools/ToolRenderer";
import EventsTimeline from "@/app/(general)/deliverable/[id]/components/EventsTimeline";
import { H1 } from "@/components/ui/Typography";

import { useTabs } from "@/hooks/useTabs";
import { useDeliverable } from "./useDeliverable";
import { useEvents } from "./useEvents";

export default function DeliverablePage() {
  const { id } = useParams();
  const [tabs, onTabsChange] = useTabs("deliverable");

  const { deliverableName, deliverableItems } = useDeliverable(id);
  const [events] = useEvents(id);

  return (
    <main className="flex-1 overflow-y-auto bg-neutral-50 p-4">
      <div className="w-full max-w-4xl md:w-9/10 lg:w-2/3 rounded-sm m-auto mb-4 flex flex-row justify-between items-center">
        <Tabs value={tabs} onValueChange={onTabsChange}>
          <TabsList>
            <TabsTrigger value="deliverable">Livrable</TabsTrigger>
            <TabsTrigger value="events">Évènements</TabsTrigger>
          </TabsList>
        </Tabs>
        <Button variant="outline" size="icon" asChild>
          <Link href={`/deliverable/${id}/edit`}>
            <SquarePen />
          </Link>
        </Button>
      </div>
      <div className="w-full md:w-9/10 lg:w-2/3 max-w-4xl bg-white shadow-md rounded-sm min-h-100 flex flex-col items-center m-auto py-14 px-12">
        <H1>{deliverableName}</H1>
        {/* <h1 className="text-2xl font-bold cursor-text py-0.5 w-full">
          {deliverableName}
        </h1> */}
        <div className="w-full">
          {tabs === "deliverable" &&
            deliverableItems.map((deliverableItem) => (
              <ToolRenderer
                key={deliverableItem._id}
                id={deliverableItem._id}
                deliverableId={id}
                type={deliverableItem.itemType}
                editMode={false}
              />
            ))}
          {tabs === "events" && <EventsTimeline events={events} />}
        </div>
      </div>
    </main>
  );
}

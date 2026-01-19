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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EventEditionDialog } from "@/app/(general)/deliverable/[id]/edit/components/EventEditionDialog";

import { Siren, TriangleAlert, Ellipsis } from "lucide-react";

import { formatDate } from "@/utils";

import { useEvents } from "../useEvents";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

export default function EventsTimeline({
  events,
  editMode = false,
  onUpdateEvent,
  onDeleteEvent,
}) {
  return (
    <Timeline className="mt-8">
      {events.map((event) => (
        <TimelineItem
          key={event._id}
          step={event._id}
          className="group-data-[orientation=vertical]/timeline:ms-10 group-data-[orientation=vertical]/timeline:not-last:pb-8"
        >
          <TimelineHeader>
            <TimelineSeparator className="group-data-[orientation=vertical]/timeline:-left-7 group-data-[orientation=vertical]/timeline:h-[calc(100%-1.5rem-0.25rem)] group-data-[orientation=vertical]/timeline:translate-y-6.5" />
            <TimelineTitle className="mt-0.5 font-semibold">
              {`${event.createdBy.firstname} ${event.createdBy.lastname}`}{" "}
              <span className="text-muted-foreground text-sm font-normal">
                {"a consigné un évènement"}
              </span>
            </TimelineTitle>
            <TimelineIndicator className="bg-primary/10 group-data-completed/timeline-item:bg-primary group-data-completed/timeline-item:text-primary-foreground flex size-6 items-center justify-center border-none group-data-[orientation=vertical]/timeline:-left-7">
              <Avatar className="rounded-full">
                <AvatarFallback className="bg-[#4f4747] text-white">
                  {event.createdBy.firstname &&
                    event.createdBy.lastname &&
                    event.createdBy.firstname[0].toUpperCase() +
                      event.createdBy.lastname[0].toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </TimelineIndicator>
          </TimelineHeader>
          <TimelineContent className="text-foreground mt-2 rounded-lg border px-4 py-3 flex flex-col gap-2">
            <div className="flex gap-2 justify-between">
              <p className="font-semibold">{event.title}</p>
              {editMode && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="size-6">
                      <Ellipsis />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <EventEditionDialog
                      eventData={event}
                      onSave={onUpdateEvent}
                    />
                    <DropdownMenuItem
                      variant="destructive"
                      onSelect={() => onDeleteEvent(event._id)}
                    >
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
            <p>{event.description}</p>
            <div className="flex gap-2">
              {event.interest === "important" && (
                <Badge className="bg-[#4f4747]">
                  <TriangleAlert strokeWidth={2.5} />
                  Important
                </Badge>
              )}
              {event.interest === "critical" && (
                <Badge variant="destructive">
                  <Siren strokeWidth={2.5} />
                  Critique
                </Badge>
              )}
              <TimelineDate className="mt-1 mb-0">
                {formatDate(event.createdAt)}
              </TimelineDate>
            </div>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

import * as React from "react";

import { getEvents, addEvent, updateEvent, deleteEvent } from "@/services";

export function useEvents(deliverableId) {
  const [events, setEvents] = React.useState([]);

  React.useEffect(() => {
    getEvents(deliverableId).then((eventsCollected) =>
      setEvents(eventsCollected)
    );
  }, []);

  const onAddEvent = (eventData) => {
    addEvent(deliverableId, eventData).then((newEvent) =>
      setEvents([newEvent, ...events])
    );
  };

  const onChangeEvent = (eventId, eventData) => {
    updateEvent(deliverableId, eventId, eventData).then(() => {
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

  const onDeleteEvent = (eventId) => {
    deleteEvent(deliverableId, eventId).then(() =>
      setEvents(events.filter((event) => event._id !== eventId))
    );
  };

  return [events, { onAddEvent, onChangeEvent, onDeleteEvent }];
}

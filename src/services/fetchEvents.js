import { store } from "@/store/store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getEvents = async (deliverableId) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/events`,
    {
      method: "GET",
      credentials: "include",
      headers: { authorization: token },
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const getEvent = async (deliverableId, eventId) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/events/${eventId}`,
    {
      method: "GET",
      credentials: "include",
      headers: { authorization: token },
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const addEvent = async (deliverableId, data) => {
  const { token } = store.getState().user.value;
  const { title, description, interest } = data;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/events`,
    {
      method: "POST",
      credentials: "include",
      headers: { authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, interest }),
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const updateEvent = async (deliverableId, eventId, data) => {
  const { token } = store.getState().user.value;
  const { title, description, interest } = data;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/events/${eventId}`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, interest }),
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }
};

export const deleteEvent = async (deliverableId, eventId) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/events/${eventId}`,
    {
      method: "DELETE",
      credentials: "include",
      headers: { authorization: token },
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }
};

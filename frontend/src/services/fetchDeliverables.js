import { store } from "@/store/store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getDeliverables = async () => {
  const { token } = store.getState().user.value;

  const res = await fetch(`${API_BASE_URL}/deliverables`, {
    method: "GET",
    credentials: "include",
    headers: { authorization: token },
  });
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const getDeliverable = async (deliverableId) => {
  const { token } = store.getState().user.value;

  const res = await fetch(`${API_BASE_URL}/deliverables/${deliverableId}`, {
    method: "GET",
    credentials: "include",
    headers: { authorization: token },
  });
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const getDeliverableThumbnail = async (deliverableId) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/thumbnail`,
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

export const createDeliverable = async (name, template) => {
  const { token } = store.getState().user.value;

  const res = await fetch(`${API_BASE_URL}/deliverables`, {
    method: "POST",
    credentials: "include",
    headers: { authorization: token, "Content-Type": "application/json" },
    body: JSON.stringify({ name, template }),
  });
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const updateThumbnail = async (deliverableId, formData) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/thumbnail`,
    {
      method: "PUT",
      credentials: "include",
      headers: { authorization: token },
      body: formData,
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const renameDeliverable = async (deliverableId, newName) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/rename`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName }),
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const updateItemsOrder = async (deliverableId, deliverableItems) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/updateItems`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({ deliverableItems }),
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }
};

export const deleteThumbnail = async (deliverableId) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/thumbnail`,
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

export const deleteDeliverable = async (deliverableId) => {
  const { token } = store.getState().user.value;

  const res = await fetch(`${API_BASE_URL}/deliverables/${deliverableId}`, {
    method: "DELETE",
    credentials: "include",
    headers: { authorization: token, "Content-Type": "application/json" },
  });
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }
};

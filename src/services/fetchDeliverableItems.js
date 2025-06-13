import { store } from "@/store/store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getDeliverableItem = async (deliverableId, deliverableItemId) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/deliverableItems/${deliverableItemId}`,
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

export const addDeliverableItem = async (deliverableId, itemType) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/deliverableItems`,
    {
      method: "POST",
      credentials: "include",
      headers: { authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({ itemType }),
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const updateDeliverableItem = async (
  deliverableId,
  deliverableItemId,
  data
) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/deliverableItems/${deliverableItemId}`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({ data }),
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const updateIsTitleDisplayed = async (
  deliverableId,
  deliverableItemId
) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/deliverableItems/${deliverableItemId}/isTitleDisplayed`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { authorization: token },
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }
};

export const updatePicture = async (
  deliverableId,
  deliverableItemId,
  formData
) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/deliverableItems/${deliverableItemId}/picture`,
    {
      method: "PATCH",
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

export const renameDeliverableItem = async (
  deliverableId,
  deliverableItemId,
  title
) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/deliverableItems/${deliverableItemId}/rename`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    }
  );
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "unknown error");
  }

  return json.data;
};

export const deleteDeliverableItem = async (
  deliverableId,
  deliverableItemId
) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/deliverableItems/${deliverableItemId}`,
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

  return json.data;
};

export const deletePicture = async (deliverableId, deliverableItemId) => {
  const { token } = store.getState().user.value;

  const res = await fetch(
    `${API_BASE_URL}/deliverables/${deliverableId}/deliverableItems/${deliverableItemId}/picture`,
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

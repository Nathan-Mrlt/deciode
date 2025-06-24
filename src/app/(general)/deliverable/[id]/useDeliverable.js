import * as React from "react";

import {
  getDeliverable,
  renameDeliverable,
  deleteDeliverable,
} from "@/services";

import {
  addDeliverableItem,
  updateItemsOrder,
  deleteDeliverableItem,
} from "@/services";

export function useDeliverable(deliverableId, tabs) {
  const [deliverableName, setDeliverableName] = React.useState("");
  const [deliverableItems, setDeliverableItems] = React.useState([]);

  React.useEffect(() => {
    tabs === "deliverable" &&
      getDeliverable(deliverableId).then((deliverable) => {
        const { name, deliverableItems } = deliverable;
        setDeliverableName(name);
        setDeliverableItems(deliverableItems);
      });
  }, [tabs]);

  // Deliverable
  const onRenameDeliverable = (newName) => {
    renameDeliverable(deliverableId, newName).then((data) => {
      const { name } = data;
      setDeliverableName(name);
    });
  };

  const onDeleteDeliverable = async () => {
    await deleteDeliverable(deliverableId);
  };

  // DeliverableItems
  const onAddItem = (itemType) => {
    addDeliverableItem(deliverableId, itemType).then((newDeliverableItem) =>
      setDeliverableItems([...deliverableItems, newDeliverableItem])
    );
  };

  const onMoveUpItem = (deliverableItemId) => {
    const i = deliverableItems.findIndex(
      (deliverableItem) => deliverableItem._id === deliverableItemId
    );
    const deliverableItemsCopy = [...deliverableItems];
    const itemsSliceReversed = deliverableItemsCopy.slice(i, i + 2).reverse();

    deliverableItemsCopy.splice(i, 2, ...itemsSliceReversed);

    updateItemsOrder(deliverableId, deliverableItemsCopy).then(() =>
      setDeliverableItems(deliverableItemsCopy)
    );
  };

  const onMoveDownItem = (deliverableItemId) => {
    const i = deliverableItems.findIndex(
      (deliverableItem) => deliverableItem._id === deliverableItemId
    );
    const deliverableItemsCopy = [...deliverableItems];
    const itemsSliceReversed = deliverableItemsCopy
      .slice(i - 1, i + 1)
      .reverse();
    deliverableItemsCopy.splice(i - 1, 2, ...itemsSliceReversed);

    updateItemsOrder(deliverableId, deliverableItemsCopy).then(() =>
      setDeliverableItems(deliverableItemsCopy)
    );
  };

  const onDeleteItem = (deliverableItemId) => {
    deleteDeliverableItem(deliverableId, deliverableItemId).then(() => {
      const deliverableItemsCopy = deliverableItems.filter(
        (deliverableItem) => deliverableItem._id !== deliverableItemId
      );
      setDeliverableItems(deliverableItemsCopy);
    });
  };

  return {
    deliverableName,
    deliverableItems,
    onRenameDeliverable,
    onDeleteDeliverable,
    onAddItem,
    onMoveUpItem,
    onMoveDownItem,
    onDeleteItem,
  };
}

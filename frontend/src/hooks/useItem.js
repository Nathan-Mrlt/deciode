import * as React from "react";

export function useItem(itemId, initialValue, itemType, { onUpdateItem }) {
  const [item, setItem] = React.useState(initialValue);
  const [editable, setEditable] = React.useState(false);

  React.useEffect(() => setItem(initialValue), [initialValue]);

  const onChangeItem = (value) => {
    setItem(value);
  };

  const toggleEditable = () => {
    setEditable((prev) => !prev);
  };

  const onCancel = () => {
    setItem(initialValue);
    setEditable(false);
  };

  const onValidate = () => {
    onUpdateItem(itemType, itemId, item);
    setEditable(false);
  };

  return { item, editable, onChangeItem, toggleEditable, onCancel, onValidate };
}

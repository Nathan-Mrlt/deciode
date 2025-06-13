import React from "react";
import { getToolComponent } from "./index";

const ToolRenderer = ({
  id,
  deliverableId,
  type,
  editMode = true,
  isFirst,
  isLast,
  onMoveDown,
  onMoveUp,
  onDelete,
}) => {
  const ToolComponent = getToolComponent(type);

  if (!ToolComponent) {
    return <div>Outil inconnu: {type}</div>;
  }

  return (
    <ToolComponent
      id={id}
      deliverableId={deliverableId}
      editMode={editMode}
      isFirst={isFirst}
      isLast={isLast}
      onMoveDown={onMoveDown}
      onMoveUp={onMoveUp}
      onDelete={onDelete}
    />
  );
};

export default React.memo(ToolRenderer);

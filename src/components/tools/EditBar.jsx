import { Button } from "@/components/ui/button";

import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";

export function EditBar({
  children,
  deliverableItemId,
  isFirst,
  isLast,
  onMoveDown,
  onMoveUp,
  onDelete,
}) {
  return (
    <div className="flex flex-row justify-end items-center gap-2 mb-2">
      <Button
        variant="secondary"
        disabled={isFirst}
        size="icon"
        onClick={() => onMoveDown(deliverableItemId)}
      >
        <ChevronUp />
      </Button>
      <Button
        variant="secondary"
        disabled={isLast}
        size="icon"
        onClick={() => onMoveUp(deliverableItemId)}
      >
        <ChevronDown />
      </Button>
      {children}
      <Button
        variant="secondary"
        size="icon"
        onClick={() => onDelete(deliverableItemId)}
      >
        <Trash2 />
      </Button>
    </div>
  );
}

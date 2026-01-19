import * as React from "react";

import Image from "next/image";
import { Handle, Position } from "@xyflow/react";
import { cn } from "@/lib/utils";

export function EditableNode({ data }) {
  const [isOver, setIsOver] = React.useState(false);
  return (
    <>
      <div
        className="flex flex-col p-1 rounded-md justify-center items-center hover:bg-clip-padding hover:backdrop-filter  hover:backdrop-blur hover:bg-opacity-10 hover:backdrop-saturate-100 hover:backdrop-contrast-100 hover:border-2"
        onMouseEnter={() => setIsOver(true)}
        onMouseLeave={() => setIsOver(false)}
      >
        {data.mainActor ? (
          <Image
            src={"/mainPawn.svg"}
            width={150}
            height={270.95}
            className={cn(
              data.influenceLevel === "low" && "size-8",
              data.influenceLevel === "medium" && "size-11",
              data.influenceLevel === "high" && "size-14"
            )}
            alt="actor"
          />
        ) : (
          <Image
            src={"/chessPawn.svg"}
            width={32}
            height={32}
            className={cn(
              data.influenceLevel === "low" && "size-8",
              data.influenceLevel === "medium" && "size-11",
              data.influenceLevel === "high" && "size-14"
            )}
            alt="actor"
          />
        )}

        <p className="text-sm font-semibold">{data.name}</p>
        <Handle
          type="source"
          position={Position.Top}
          id="a"
          className={cn(
            "!rounded-md !w-5 !h-1 !border-0 !bg-gray-400",
            !isOver && "!invisible"
          )}
        />
        <Handle
          type="target"
          position={Position.Top}
          id="b"
          className={cn(
            "!rounded-md !w-5 !h-1 !border-0 !bg-gray-400",
            !isOver && "!invisible"
          )}
        />
        <Handle
          type="source"
          position={Position.Left}
          id="c"
          className={cn(
            "!rounded-md !h-5 !w-1 !border-0 !bg-gray-400",
            !isOver && "!invisible"
          )}
        />
        <Handle
          type="target"
          position={Position.Left}
          id="d"
          className={cn(
            "!rounded-md !h-5 !w-1 !border-0 !bg-gray-400",
            !isOver && "!invisible"
          )}
        />
        <Handle
          type="source"
          position={Position.Right}
          id="e"
          className={cn(
            "!rounded-md !h-5 !w-1 !border-0 !bg-gray-400",
            !isOver && "!invisible"
          )}
        />
        <Handle
          type="target"
          position={Position.Right}
          id="f"
          className={cn(
            "!rounded-md !h-5 !w-1 !border-0 !bg-gray-400",
            !isOver && "!invisible"
          )}
        />
        <Handle
          type="source"
          position={Position.Bottom}
          id="g"
          className={cn(
            "!rounded-md !w-5 !h-1 !border-0 !bg-gray-400",
            !isOver && "!invisible"
          )}
        />
        <Handle
          type="target"
          position={Position.Bottom}
          id="h"
          className={cn(
            "!rounded-md !w-5 !h-1 !border-0 !bg-gray-400",
            !isOver && "!invisible"
          )}
        />
      </div>
    </>
  );
}

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

import { ArrowUpDown, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { NodeEditionDialog } from "./dialogs/NodeDialogs";
import { EdgeEditionDialog } from "./dialogs/EdgeDialogs";

export function NodeDetailsContainer({ actor, onEdit, onDelete, editMode }) {
  const { name, strengths, weaknesses, influenceLevel, mainActor } = actor.data;

  const getInfluenceLevelLabel = () => {
    switch (influenceLevel) {
      case "low":
        return "Faible influence";
      case "medium":
        return "Influence normale";
      case "high":
        return "Forte influence";
    }
  };

  return (
    <div className="grid grid-cols-3 auto-rows-fr h-full relative">
      <div className="flex flex-col gap-8 w-full justify-center items-center h-full p-3 bg-gray-50 rounded-tl-md rounded-bl-md">
        {editMode && (
          <div className="flex gap-2">
            <NodeEditionDialog actor={actor} onSave={onEdit} />
            <Button
              variant="destructive"
              size="icon"
              className="size-7"
              onClick={() => onDelete(actor)}
            >
              <Trash2 />
            </Button>
          </div>
        )}
        <div className="flex flex-col gap-4 justify-center items-center">
          {mainActor ? (
            <Image
              src={"/mainPawn.svg"}
              width={150}
              height={270.95}
              alt="chess pawn"
              className="size-14"
            />
          ) : (
            <Image
              src={"/chessPawn.svg"}
              width={32}
              height={32}
              alt="chess pawn"
              className="size-14"
            />
          )}

          <Badge>{getInfluenceLevelLabel()}</Badge>
          <p className="font-semibold text-md">{name}</p>
        </div>
      </div>
      <div className="h-full flex flex-col gap-2 p-4">
        <p className="text-md font-semibold text-center">👍 Points forts</p>
        <div className="flex-1 overflow-y-auto">
          <p className="text-sm text-center">{strengths}</p>
        </div>
      </div>
      <div className="h-full flex flex-col gap-2 p-4">
        <p className="text-md font-semibold text-center">👎 Points faibles</p>
        <div className="flex-1 overflow-y-auto">
          <p className="text-sm text-center">{weaknesses}</p>
        </div>
      </div>
    </div>
  );
}

export function EdgeDetailsContainer({ relation, onEdit, onDelete, editMode }) {
  return (
    <div className="grid grid-cols-2 auto-rows-fr h-full w-full relative">
      <div className="flex flex-col gap-8 w-full h-full justify-center items-center bg-gray-50 p-3">
        {editMode && (
          <div className="flex gap-2">
            <EdgeEditionDialog relation={relation} onSave={onEdit} />
            <Button
              variant="destructive"
              size="icon"
              className="size-7"
              onClick={() => onDelete(relation)}
            >
              <Trash2 />
            </Button>
          </div>
        )}
        <div className="flex flex-col justify-center items-center gap-4">
          <p className="font-semibold text-md">{relation.sourceName}</p>
          <div className="flex gap-2">
            <ArrowUpDown />
            <p className="text-sm">{relation.label}</p>
          </div>

          <p className="font-semibold text-md">{relation.targetName}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-3">
        <p className="text-md font-semibold">Description</p>
        <div className="flex-1 overflow-y-auto">
          <p className="text-sm">{relation.description}</p>
        </div>
      </div>
    </div>
  );
}

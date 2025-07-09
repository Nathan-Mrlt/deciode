import * as React from "react";
import { ReactFlow } from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { ChessGrid } from "./ChessGrid";

import { SelectionDisplay } from "./SelectionDisplay";
import { CustomEdge } from "./CustomEdge";
import { ReadableNode } from "./ReadableNode";
import { EditableNode } from "./EditableNode";

import { Title } from "@/components/tools/Title";
import { EditBar } from "@/components/tools/EditBar";
import { Tabs, TabsTrigger, TabsList } from "@/components/ui/tabs";
import { NewNodeDialog } from "./dialogs/NodeDialogs";
import { NewEdgeDialog } from "./dialogs/EdgeDialogs";
import {
  NodeDetailsContainer,
  EdgeDetailsContainer,
} from "./ElementsContainer";

import {
  useChessboardSelection,
  useChessboardDimensions,
  useChessboardNodes,
  useChessboardEdges,
  useChessboardData,
} from "./hooks";

import { cn } from "@/lib/utils";

const nodeTypes = {
  editableNode: EditableNode,
  readableNode: ReadableNode,
};

const edgeTypes = {
  customEdge: CustomEdge,
};

const proOptions = { hideAttribution: true };

export default function InvisibleChessboards({
  id,
  deliverableId,
  editMode,
  isFirst,
  isLast,
  onMoveDown,
  onMoveUp,
  onDelete,
}) {
  // Etats pour gérer la création d'un nouveau lien
  const [isOpenEdgeDialog, setIsOpenEdgeDialog] = React.useState(false);
  const [edgeParams, setEdgeParams] = React.useState({});

  // Hook pour gérer la sélection de noeuds/liens
  const { selection, onSelectionChange, isNodeSelected, isEdgeSelected } =
    useChessboardSelection();

  // Hook pour gérer le redimensionnement de la mindmap
  const {
    chessboardRef,
    width,
    height,
    savedChessboardSize,
    setSavedChessboardSize,
  } = useChessboardDimensions();

  // Hook pour gérer les edges
  const {
    edges,
    onEdgesChange,
    onAddEdge,
    onSetEdges,
    onUpdateEdge,
    onUpdateEdgesByNodeId,
    onDeleteEdge,
    onDeleteEdgesByNodeId,
  } = useChessboardEdges({
    onAddEdge: (edge) => {
      setIsOpenEdgeDialog(false);
      onSelectionChange(edge);
    },
    onUpdateEdge: (edge) => onSelectionChange(edge),
    onDeleteEdge: () => onSelectionChange(null),
  });

  // Hook pour gérer les nodes
  const {
    nodes,
    onNodesChange,
    chessboard,
    onChessboardChange,
    onAddNode,
    onSetNodes,
    onUpdateNode,
    onUpdateNodesPosition,
    onDeleteNode,
  } = useChessboardNodes(editMode, {
    onAddNode: (node) => onSelectionChange(node),
    onUpdateNode: (node) => {
      onSelectionChange(node);
      onUpdateEdgesByNodeId(node.id, node.data.name);
    },
    onDeleteNode: (node) => {
      onDeleteEdgesByNodeId(node.id);
      onSelectionChange(null);
    },
  });

  // Hook pour gérer le chargement/ la sauvegarde des données
  const { toolTitle, onRenameDeliverableItem } = useChessboardData(
    id,
    deliverableId,
    nodes,
    edges,
    savedChessboardSize,
    width,
    {
      onSetNodes,
      onUpdateNodesPosition,
      onSaveChessboardSize: setSavedChessboardSize,
      onSetEdges,
    }
  );

  const handleCloseDialog = () => setIsOpenEdgeDialog(false);

  const onConnect = React.useCallback(
    (params) => {
      const sourceNode = nodes.find((node) => node.id === params.source);
      const targetNode = nodes.find((node) => node.id === params.target);

      setEdgeParams({
        ...params,
        sourceName: sourceNode.data.name,
        targetName: targetNode.data.name,
        type: "customEdge",
      });

      setIsOpenEdgeDialog(true);
    },
    [nodes]
  );

  return (
    <div className="w-full mt-6">
      {editMode && (
        <EditBar
          deliverableItemId={id}
          isFirst={isFirst}
          isLast={isLast}
          onMoveDown={onMoveDown}
          onMoveUp={onMoveUp}
          onDelete={onDelete}
        />
      )}
      <div className="flex flex-col gap-4">
        {editMode ? (
          <Title title={toolTitle} onRename={onRenameDeliverableItem} />
        ) : (
          <h2 className="scroll-m-20 text-xl font-semibold tracking-tight mb-2">
            {toolTitle}
          </h2>
        )}
        <div
          className={cn(
            "flex items-center",
            editMode ? "justify-between" : "justify-center"
          )}
        >
          <Tabs value={chessboard} onValueChange={onChessboardChange}>
            <TabsList>
              <TabsTrigger value="all">Tous les échiquiers</TabsTrigger>
              <TabsTrigger value="political">Géopolitique</TabsTrigger>
              <TabsTrigger value="economical">Economique</TabsTrigger>
              <TabsTrigger value="societal">Sociétal</TabsTrigger>
            </TabsList>
          </Tabs>
          {editMode && (
            <NewNodeDialog
              onSave={onAddNode}
              defaultChessboard={
                chessboard !== "all" ? chessboard : "economical"
              }
            />
          )}
        </div>
        <NewEdgeDialog
          edgeParams={edgeParams}
          isOpen={isOpenEdgeDialog}
          onSave={onAddEdge}
          onClose={handleCloseDialog}
        />
        <div ref={chessboardRef}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            panOnDrag={false}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodesDraggable={editMode}
            nodesConnectable={editMode}
            connectOnClick={editMode}
            zoomOnScroll={false}
            zoomOnPinch={false}
            zoomOnDoubleClick={false}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            preventScrolling={false}
            multiSelectionKeyCode={null}
            proOptions={proOptions}
            nodeExtent={
              width && height
                ? [
                    [0, 0],
                    [width, height],
                  ]
                : undefined
            }
            translateExtent={
              width && height
                ? [
                    [0, 0],
                    [width, height],
                  ]
                : undefined
            }
          >
            <ChessGrid />
            <SelectionDisplay onSelectionChange={onSelectionChange} />
          </ReactFlow>
        </div>
        <div className="w-full h-60 rounded-md border">
          {isNodeSelected && (
            <NodeDetailsContainer
              actor={selection}
              onEdit={onUpdateNode}
              onDelete={onDeleteNode}
              editMode={editMode}
            />
          )}
          {isEdgeSelected && (
            <EdgeDetailsContainer
              relation={selection}
              onEdit={onUpdateEdge}
              onDelete={onDeleteEdge}
              editMode={editMode}
            />
          )}
          {!selection && (
            <div className="h-full w-full bg-gray-50 rounded-md flex justify-center items-center">
              <p className="text-neutral-700 text-sm">
                Aucun acteur/relation sélectionné.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

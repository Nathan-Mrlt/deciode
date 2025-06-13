import "@xyflow/react/dist/style.css";

import * as React from "react";

import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
} from "@xyflow/react";

import { Plus, ChevronDown, ChevronUp, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Title } from "../Title";

import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import { generateId } from "@/utils";

import { CustomNodeView } from "@/components/react-flow/CustomNodeView";
import { CustomNodeEdit } from "@/components/react-flow/CustomNodeEdit";

import debounce from "lodash.debounce";

const nodeTypes = {
  customNodeEdit: CustomNodeEdit,
  customNodeView: CustomNodeView,
};

export default function MindMap({
  id,
  deliverableId,
  editMode,
  isFirst,
  isLast,
  onMoveDown,
  onMoveUp,
  onDelete,
}) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [toolTitle, setToolTitle] = React.useState(null);
  const [dataLoaded, setDataLoaded] = React.useState(false);

  const debounceSave = React.useCallback(
    debounce(async () => {
      const dataToSave = { nodes, edges };
      await updateDeliverableItem(deliverableId, id, dataToSave);
    }, 2000),
    [deliverableId, id, nodes, edges]
  );

  React.useEffect(() => {
    getDeliverableItem(deliverableId, id).then((deliverableItem) => {
      const { title } = deliverableItem;
      setToolTitle(title);

      const { nodes, edges } = deliverableItem.data;
      setNodes(
        nodes.map((node) => {
          return {
            ...node,
            type: editMode ? "customNodeEdit" : "customNodeView",
            data: {
              ...node.data,
              onDelete: handleDeleteNode,
              onColorChange: handleChangeNodeColor,
              onFontStyleChange: handleChangeNodeFontStyle,
              onLabelChange: handleChangeNodeLabel,
            },
          };
        })
      );
      setEdges(edges);
      setDataLoaded(true);
    });
  }, []);

  const handleAddNode = () => {
    const nodeId = generateId();
    setNodes((prevNodes) => [
      ...prevNodes,
      {
        id: nodeId,
        position: { x: 0, y: 0 },
        type: "customNodeEdit",
        data: {
          id: nodeId,
          label: "Nouveau noeud",
          color: "white",
          fontStyle: "normal",
          onDelete: handleDeleteNode,
          onColorChange: handleChangeNodeColor,
          onFontStyleChange: handleChangeNodeFontStyle,
          onLabelChange: handleChangeNodeLabel,
        },
      },
    ]);
  };

  const handleChangeNodeColor = React.useCallback((nodeId) => {
    setNodes((prevNodes) => {
      const nodeIndex = prevNodes.findIndex((node) => node.data.id === nodeId);

      let newColor;
      switch (prevNodes[nodeIndex].data.color) {
        case "white":
          newColor = "blue";
          break;
        case "blue":
          newColor = "indigo";
          break;
        case "indigo":
          newColor = "pink";
          break;
        case "pink":
          newColor = "red";
          break;
        case "red":
          newColor = "orange";
          break;
        case "orange":
          newColor = "amber";
          break;
        case "amber":
          newColor = "emerald";
          break;
        default:
          newColor = "white";
      }

      return prevNodes.map((node, index) =>
        index === nodeIndex
          ? { ...node, data: { ...node.data, color: newColor } }
          : node
      );
    });
  }, []);

  const handleChangeNodeFontStyle = React.useCallback((nodeId) => {
    setNodes((prevNodes) =>
      prevNodes.map((node) => {
        if (node.data.id === nodeId)
          return node.data.fontStyle === "normal"
            ? { ...node, data: { ...node.data, fontStyle: "bold" } }
            : { ...node, data: { ...node.data, fontStyle: "normal" } };

        return node;
      })
    );
  }, []);

  const handleChangeNodeLabel = React.useCallback((nodeId, newLabel) => {
    setNodes((prevNodes) => {
      const nodesCopy = [...prevNodes];
      const nodeIndex = nodesCopy.findIndex((node) => node.data.id === nodeId);

      nodesCopy[nodeIndex].data.label = newLabel;

      return nodesCopy;
    });
  }, []);

  const handleDeleteNode = (nodeId) => {
    setNodes((prevNodes) =>
      prevNodes.filter((node) => node.data.id !== nodeId)
    );
  };

  const onConnect = React.useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const handleRenameDeliverableItem = (newTitle) => {
    renameDeliverableItem(deliverableId, id, newTitle).then(() =>
      setToolTitle(newTitle)
    );
  };

  React.useEffect(() => {
    return () => {
      debounceSave.flush();
      debounceSave.cancel();
    };
  }, [debounceSave]);

  React.useEffect(() => {
    dataLoaded && debounceSave();
  }, [nodes, edges]);

  const editBar = (
    <div className="flex flex-row justify-end items-center gap-2 mb-2">
      <Button
        variant="secondary"
        disabled={isFirst}
        size="icon"
        onClick={() => onMoveDown(id)}
      >
        <ChevronUp />
      </Button>
      <Button
        variant="secondary"
        disabled={isLast}
        size="icon"
        onClick={() => onMoveUp(id)}
      >
        <ChevronDown />
      </Button>
      <Button variant="secondary" size="icon" onClick={() => onDelete(id)}>
        <Trash2 />
      </Button>
    </div>
  );

  return (
    <div className="w-full mt-6">
      {editMode && editBar}
      <div className="flex flex-col gap-4">
        {editMode ? (
          <Title title={toolTitle} onRename={handleRenameDeliverableItem} />
        ) : (
          <h2 className="scroll-m-20 text-xl font-semibold tracking-tight mb-2">
            {toolTitle}
          </h2>
        )}
        <div className="w-full h-[500px] relative">
          {editMode && (
            <Button
              variant="outline"
              size="icon"
              className="absolute right-2 top-2 z-1"
              onClick={handleAddNode}
            >
              <Plus />
            </Button>
          )}
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            nodesDraggable={editMode}
            nodesConnectable={editMode}
            connectOnClick={editMode}
            fitView
          >
            <Controls showInteractive={false} />
            <Background variant={editMode && "dots"} gap={12} size={1} />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}

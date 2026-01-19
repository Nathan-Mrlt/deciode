import * as React from "react";
import { useNodesState } from "@xyflow/react";
import { useTabs } from "@/hooks/useTabs";
import { generateId } from "@/utils";

const updateNodeCoordinates = (x, y, initialSize, newSize) => {
  const xUpdated = (x * newSize) / initialSize;
  const yUpdated = (y * newSize) / initialSize;

  return { x: xUpdated, y: yUpdated };
};

export function useChessboardNodes(
  editMode,
  { onAddNode, onUpdateNode, onDeleteNode }
) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [chessboard, onChessboardChange] = useTabs("all");

  React.useEffect(() => {
    setNodes((prevNodes) =>
      prevNodes.map((prevNode) => ({
        ...prevNode,
        hidden: chessboard !== "all" && prevNode.data.chessboard !== chessboard,
      }))
    );
  }, [chessboard, setNodes]);

  const handleAddNode = (nodeData) => {
    const nodeId = generateId();
    const newNode = {
      id: nodeId,
      position: { x: 0, y: 0 },
      type: "editableNode",
      data: {
        ...nodeData,
      },
    };
    setNodes((prevNodes) => [...prevNodes, newNode]);
    // Mettre l'ajout à la sélection
    onAddNode(newNode);
  };

  const handleSetNodes = (
    nodesData,
    updatePosition = false,
    { initialeScale, newScale } = {}
  ) => {
    updatePosition
      ? setNodes(
          nodesData.map((node) => {
            const { x, y } = node.position;
            const position = updateNodeCoordinates(
              x,
              y,
              initialeScale,
              newScale
            );
            return {
              ...node,
              position,
              type: editMode ? "editableNode" : "readableNode",
              hidden: false,
            };
          })
        )
      : setNodes(
          nodesData.map((node) => {
            return {
              ...node,
              type: editMode ? "editableNode" : "readableNode",
              hidden: false,
            };
          })
        );
  };

  const handleUpdateNode = (node) => {
    setNodes((prevNodes) =>
      prevNodes.map((prevNode) => {
        const { position } = prevNode;
        return prevNode.id === node.id ? { ...node, position } : prevNode;
      })
    );
    // Mettre l'ajout du noeud à la sélection + maj des edges
    onUpdateNode(node);
  };

  const handleUpdateNodesPosition = (initialScale, newScale) => {
    setNodes((prevNodes) =>
      prevNodes.map((prevNode) => {
        const { x, y } = prevNode.position;
        const position = updateNodeCoordinates(x, y, initialScale, newScale);
        return { ...prevNode, position };
      })
    );
  };

  const handleDeleteNode = (node) => {
    setNodes((prevNodes) =>
      prevNodes.filter((prevNode) => prevNode.id !== node.id)
    );
    // Mettre la sélection à null + suppression des liens
    onDeleteNode(node);
  };

  return {
    nodes,
    onNodesChange,
    chessboard,
    onChessboardChange,
    onAddNode: handleAddNode,
    onSetNodes: handleSetNodes,
    onUpdateNode: handleUpdateNode,
    onUpdateNodesPosition: handleUpdateNodesPosition,
    onDeleteNode: handleDeleteNode,
  };
}

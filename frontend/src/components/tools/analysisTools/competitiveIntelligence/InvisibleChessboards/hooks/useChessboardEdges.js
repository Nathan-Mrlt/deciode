import { useEdgesState, addEdge } from "@xyflow/react";

export function useChessboardEdges({ onAddEdge, onUpdateEdge, onDeleteEdge }) {
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const handleAddEdge = (edge) => {
    setEdges((eds) => addEdge(edge, eds));
    // Fermer le dialog setIsOpenEdgeDialog(false);
    // Ajouter le lien en sélection
    onAddEdge(edge);
  };

  const handleSetEdges = (edgesData) => {
    setEdges(edgesData);
  };

  const handleUpdateEdge = (edge) => {
    setEdges((prevEdges) =>
      prevEdges.map((prevEdge) =>
        prevEdge.id === edge.id ? { ...prevEdge, ...edge } : prevEdge
      )
    );
    // Mettre à nouveau le noeud en sélection
    onUpdateEdge(edge);
  };

  const handleUpdateEdgesByNodeId = (nodeId, nodeName) => {
    setEdges((prevEdges) =>
      prevEdges.map((prevEdge) => {
        if (prevEdge.source === nodeId) {
          return { ...prevEdge, sourceName: nodeName };
        } else if (prevEdge.target === nodeId) {
          return { ...prevEdge, targetName: nodeName };
        }
        return prevEdge;
      })
    );
  };

  const handleDeleteEdge = (edge) => {
    setEdges((prevEdges) =>
      prevEdges.filter((prevEdge) => prevEdge.id !== edge.id)
    );
    // Nettoyer la sélection
    onDeleteEdge();
  };

  const handleDeleteEdgesByNodeId = (nodeId) => {
    setEdges((prevEdges) =>
      prevEdges.filter(
        (prevEdge) => prevEdge.source !== nodeId && prevEdge.target !== nodeId
      )
    );
  };

  return {
    edges,
    onEdgesChange,
    onAddEdge: handleAddEdge,
    onSetEdges: handleSetEdges,
    onUpdateEdge: handleUpdateEdge,
    onUpdateEdgesByNodeId: handleUpdateEdgesByNodeId,
    onDeleteEdge: handleDeleteEdge,
    onDeleteEdgesByNodeId: handleDeleteEdgesByNodeId,
  };
}

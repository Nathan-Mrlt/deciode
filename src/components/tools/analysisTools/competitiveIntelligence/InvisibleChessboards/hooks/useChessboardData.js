import * as React from "react";
import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import debounce from "lodash.debounce";

export function useChessboardData(
  id,
  deliverableId,
  nodes,
  edges,
  savedChessboardSize,
  width,
  { onSetNodes, onUpdateNodesPosition, onSaveChessboardSize, onSetEdges }
) {
  const [dataLoaded, setDataLoaded] = React.useState(false);
  const [toolTitle, setToolTitle] = React.useState(null);

  React.useEffect(() => {
    if (width && !dataLoaded) {
      getDeliverableItem(deliverableId, id).then((deliverableItem) => {
        const { title } = deliverableItem;
        setToolTitle(title);
        const { nodes, edges, chessboardScale } = deliverableItem.data;

        // Insérer les noeuds directement si pas de changement de width
        if (chessboardScale === width) {
          onSetNodes(nodes);
        } else {
          // Modifier les noeuds si changement de width
          onSetNodes(nodes, true, {
            initialeScale: chessboardScale,
            newScale: width,
          });
        }
        //setSavedChessboardSize(width);
        onSaveChessboardSize(width);
        onSetEdges(edges);
        setDataLoaded(true);
      });
    } else if (width && dataLoaded) {
      // Maj des noeuds si la width change
      onUpdateNodesPosition(savedChessboardSize, width);
      //setSavedChessboardSize(width);
      onSaveChessboardSize(width);
    }
  }, [width]);

  // Sauvegarde debounce
  const handleDebounceSave = React.useCallback(
    debounce(async (currentNodes, currentEdges, currentScale) => {
      const dataToSave = {
        nodes: currentNodes,
        edges: currentEdges,
        chessboardScale: currentScale,
      };
      await updateDeliverableItem(deliverableId, id, dataToSave);
    }, 2000),
    [deliverableId, id]
  );

  React.useEffect(() => {
    return () => {
      handleDebounceSave.flush();
      handleDebounceSave.cancel();
    };
  }, [handleDebounceSave]);

  React.useEffect(() => {
    dataLoaded && handleDebounceSave(nodes, edges, savedChessboardSize);
  }, [nodes, edges, savedChessboardSize]);

  const handleRenameDeliverableItem = (newTitle) => {
    renameDeliverableItem(deliverableId, id, newTitle).then(() =>
      setToolTitle(newTitle)
    );
  };

  return {
    toolTitle,
    onRenameDeliverableItem: handleRenameDeliverableItem,
  };
}

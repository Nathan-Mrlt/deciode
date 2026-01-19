import * as React from "react";
import { useElementSize } from "@/hooks/useElementSize";

export function useChessboardDimensions() {
  const chessboardRef = React.useRef(null);
  const { width, height } = useElementSize(chessboardRef);
  const [savedChessboardSize, setSavedChessboardSize] = React.useState(null);

  return {
    chessboardRef,
    width,
    height,
    savedChessboardSize,
    setSavedChessboardSize,
  };
}

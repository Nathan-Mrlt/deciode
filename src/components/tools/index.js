import TextEditor from "./textTools/TextEditor";
import Picture from "./textTools/Picture";

import Swot from "./analysisTools/Swot";
import IntentionCapacity from "./analysisTools/IntentionCapacity";
import Bcg2 from "./analysisTools/Bcg2";
import CriticalChanges from "./analysisTools/CriticalChanges";
import Pestel from "./analysisTools/Pestel";
import ChangesIntensity from "./analysisTools/ChangesIntensity";

import MindMap from "./datavizTools/Mindmap";
import BarChart from "./datavizTools/BarChart";

export const TOOLS_REGISTRY = {
  textEditor: TextEditor,
  picture: Picture,
  swot: Swot,
  intentionCapacity: IntentionCapacity,
  bcg2: Bcg2,
  mindmap: MindMap,
  criticalChanges: CriticalChanges,
  barChart: BarChart,
  pestel: Pestel,
  changesIntensity: ChangesIntensity,
};

export const getToolComponent = (type) => {
  return TOOLS_REGISTRY[type] || null;
};

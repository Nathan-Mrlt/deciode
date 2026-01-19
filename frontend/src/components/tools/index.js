import TextEditor from "./textTools/TextEditor";
import Picture from "./textTools/Picture";

import Swot from "./analysisTools/marketing/Swot";
import IntentionCapacity from "./analysisTools/competitiveIntelligence/IntentionCapacity";
import Bcg2 from "./analysisTools/marketing/Bcg2";
import CriticalChanges from "./analysisTools/forecast/CriticalChanges";
import Pestel from "./analysisTools/marketing/Pestel";
import ChangesIntensity from "./analysisTools/forecast/ChangesIntensity";
import KeywordsCensus from "./analysisTools/monitoring/KeywordsCensus";
import OpSecAudit from "./analysisTools/security/OpSecAudit";
import RiskPerimeter from "./analysisTools/security/RiskPerimeter";
import InvisibleChessboards from "./analysisTools/competitiveIntelligence/InvisibleChessboards";

import Roadmap from "./planningTools/Roadmap";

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
  keywordsCensus: KeywordsCensus,
  roadmap: Roadmap,
  opSecAudit: OpSecAudit,
  riskPerimeter: RiskPerimeter,
  invisibleChessboards: InvisibleChessboards,
};

export const getToolComponent = (type) => {
  return TOOLS_REGISTRY[type] || null;
};

import { profileTools } from "./profile.tools.js";
import { knowledgeTools } from "./knowledge.tools.js";
import { actionTools } from "./action.tools.js";

export const agentTools = [
  ...profileTools,
  ...knowledgeTools,
  ...actionTools,
];
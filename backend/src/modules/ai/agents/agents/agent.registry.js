import resumeAgent from "./resume.agent.js";
import jobAgent from "./job.agent.js";
import interviewAgent from "./interview.agent.js";
import knowledgeAgent from "./knowledge.agent.js";

export const agentRegistry = {
  resume: resumeAgent,
  job: jobAgent,
  interview: interviewAgent,
  knowledge: knowledgeAgent,
};

export const getAgentById = (agentId) => {
  return agentRegistry[agentId] || null;
};
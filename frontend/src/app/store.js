
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import { authApi } from "../features/auth/authApi";
import { settingsApi } from "../features/settings/settingsApi";
import { coachApi } from "../features/coach/coachApi";
import { studyPlanApi } from "../features/studyPlans/studyPlanApi";
import { aiAssistantApi } from "../features/aiAssistant/aiAssistantApi";
import { agentApi } from "../features/aiAssistant/agentApi";
import { agentActionApi } from
  "../features/aiAssistant/agentActionApi";
import { careerWorkflowApi } from
  "../features/careerWorkflows/careerWorkflowApi";
import { resumeApi } from "../features/resumes/resumeApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [settingsApi.reducerPath]: settingsApi.reducer,
    [coachApi.reducerPath]: coachApi.reducer,
    [studyPlanApi.reducerPath]: studyPlanApi.reducer,
    [aiAssistantApi.reducerPath]: aiAssistantApi.reducer,
    [agentApi.reducerPath]: agentApi.reducer,
    [agentActionApi.reducerPath]: agentActionApi.reducer,
    [careerWorkflowApi.reducerPath]: careerWorkflowApi.reducer,
    [resumeApi.reducerPath]: resumeApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      settingsApi.middleware,
      coachApi.middleware,
      studyPlanApi.middleware,
      aiAssistantApi.middleware,
      agentApi.middleware,
      agentActionApi.middleware,
      careerWorkflowApi.middleware,
      resumeApi.middleware
    ),
});


import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import { authApi } from "../features/auth/authApi";
import { settingsApi } from "../features/settings/settingsApi";
import { coachApi } from "../features/coach/coachApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [settingsApi.reducerPath]: settingsApi.reducer,
    [coachApi.reducerPath]: coachApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      settingsApi.middleware,
      coachApi.middleware
    ),
});

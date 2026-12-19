import { createApi, fetchBaseQuery } from
  "@reduxjs/toolkit/query/react";

export const agentActionApi = createApi({
  reducerPath: "agentActionApi",

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_API_URL}/ai/agent/actions`,

    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;

      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),

  tagTypes: ["AgentActions"],

  endpoints: (builder) => ({
    getMyActions: builder.query({
      query: (status) =>
        status ? `/?status=${status}` : "/",

      providesTags: ["AgentActions"],
    }),

    approveAction: builder.mutation({
      query: (actionId) => ({
        url: `/${actionId}/approve`,
        method: "POST",
      }),

      invalidatesTags: ["AgentActions"],
    }),

    rejectAction: builder.mutation({
      query: (actionId) => ({
        url: `/${actionId}/reject`,
        method: "POST",
      }),

      invalidatesTags: ["AgentActions"],
    }),
  }),
});

export const {
  useGetMyActionsQuery,
  useApproveActionMutation,
  useRejectActionMutation,
} = agentActionApi;
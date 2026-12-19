import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const careerWorkflowApi = createApi({
  reducerPath: "careerWorkflowApi",

  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    credentials: "include",

    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;

      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),

  tagTypes: ["CareerWorkflow"],

  endpoints: (builder) => ({
    createCareerWorkflow: builder.mutation({
      query: (body) => ({
        url: "/ai/workflows",
        method: "POST",
        body,
      }),
      transformResponse: (response) => response.data,
    }),

    getCareerWorkflow: builder.query({
      query: (workflowId) => `/ai/workflows/${workflowId}`,
      transformResponse: (response) => response.data,
      providesTags: (_result, _error, workflowId) => [
        { type: "CareerWorkflow", id: workflowId },
      ],
    }),

    retryCareerWorkflow: builder.mutation({
      query: (workflowId) => ({
        url: `/ai/workflows/${workflowId}/retry`,
        method: "POST",
      }),
      transformResponse: (response) => response.data,
      invalidatesTags: (_result, _error, workflowId) => [
        { type: "CareerWorkflow", id: workflowId },
      ],
    }),
  }),
});

export const {
  useCreateCareerWorkflowMutation,
  useGetCareerWorkflowQuery,
  useRetryCareerWorkflowMutation,
} = careerWorkflowApi;

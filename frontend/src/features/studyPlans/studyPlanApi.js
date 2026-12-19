import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const studyPlanApi = createApi({
  reducerPath: "studyPlanApi",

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

  tagTypes: ["StudyPlans"],

  endpoints: (builder) => ({
    generateStudyPlan: builder.mutation({
      query: (body) => ({
        url: "/interview-prep/study-plans/generate",
        method: "POST",
        body,
      }),
      transformResponse: (response) => response.data,
      invalidatesTags: ["StudyPlans"],
    }),

    getStudyPlans: builder.query({
      query: () => "/interview-prep/study-plans",
      transformResponse: (response) => response.data,
      providesTags: ["StudyPlans"],
    }),

    getStudyPlan: builder.query({
      query: (planId) => `/interview-prep/study-plans/${planId}`,
      transformResponse: (response) => response.data,
      providesTags: ["StudyPlans"],
    }),

    updateStudyTask: builder.mutation({
      query: ({ planId, taskId, ...body }) => ({
        url: `/interview-prep/study-plans/${planId}/tasks/${taskId}`,
        method: "PATCH",
        body,
      }),
      transformResponse: (response) => response.data,
      invalidatesTags: ["StudyPlans"],
    }),

    updateStudyPlanStatus: builder.mutation({
      query: ({ planId, status }) => ({
        url: `/interview-prep/study-plans/${planId}/status`,
        method: "PATCH",
        body: { status },
      }),
      transformResponse: (response) => response.data,
      invalidatesTags: ["StudyPlans"],
    }),

    deleteStudyPlan: builder.mutation({
      query: (planId) => ({
        url: `/interview-prep/study-plans/${planId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["StudyPlans"],
    }),
  }),
});

export const {
  useGenerateStudyPlanMutation,
  useGetStudyPlansQuery,
  useGetStudyPlanQuery,
  useUpdateStudyTaskMutation,
  useUpdateStudyPlanStatusMutation,
  useDeleteStudyPlanMutation,
} = studyPlanApi;

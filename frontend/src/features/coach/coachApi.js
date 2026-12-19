import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const coachApi = createApi({
  reducerPath: "coachApi",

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

  tagTypes: ["CoachAnalytics"],

  endpoints: (builder) => ({
    getCoachOverview: builder.query({
      query: (period = "30d") =>
        `/interview-prep/coach/overview?period=${period}`,
      transformResponse: (response) => response.data,
      providesTags: ["CoachAnalytics"],
    }),

    getCoachSkills: builder.query({
      query: (period = "30d") =>
        `/interview-prep/coach/skills?period=${period}`,
      transformResponse: (response) => response.data,
      providesTags: ["CoachAnalytics"],
    }),

    getCoachRecommendations: builder.query({
      query: (period = "30d") =>
        `/interview-prep/coach/recommendations?period=${period}`,
      transformResponse: (response) => response.data,
      providesTags: ["CoachAnalytics"],
    }),

    getCoachHistory: builder.query({
      query: ({ period = "30d", page = 1, limit = 10 } = {}) =>
        `/interview-prep/coach/history?period=${period}&page=${page}&limit=${limit}`,
      transformResponse: (response) => response.data,
      providesTags: ["CoachAnalytics"],
    }),
  }),
});

export const {
  useGetCoachOverviewQuery,
  useGetCoachSkillsQuery,
  useGetCoachRecommendationsQuery,
  useGetCoachHistoryQuery,
} = coachApi;

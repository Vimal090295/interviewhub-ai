import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const resumeApi = createApi({
  reducerPath: "resumeApi",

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

  tagTypes: ["Resumes"],

  endpoints: (builder) => ({
    getResumes: builder.query({
      query: () => "/resumes?page=1&limit=100",
      transformResponse: (response) => response.data.resumes,
      providesTags: ["Resumes"],
    }),

    uploadResume: builder.mutation({
      query: (file) => {
        const body = new FormData();
        body.append("file", file);

        return {
          url: "/resumes",
          method: "POST",
          body,
        };
      },
      transformResponse: (response) => response.data,
      invalidatesTags: ["Resumes"],
    }),
  }),
});

export const {
  useGetResumesQuery,
  useUploadResumeMutation,
} = resumeApi;

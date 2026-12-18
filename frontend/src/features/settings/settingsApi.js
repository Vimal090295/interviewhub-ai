import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const settingsApi = createApi({
  reducerPath: "settingsApi",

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

  tagTypes: ["UserProfile", "UserSettings"],

  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => "/users/me",
      providesTags: ["UserProfile"],
    }),

    updateProfile: builder.mutation({
      query: (body) => ({
        url: "/users/me",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["UserProfile"],
    }),

    getSettings: builder.query({
      query: () => "/users/me/settings",
      providesTags: ["UserSettings"],
    }),

    updateSettings: builder.mutation({
      query: (body) => ({
        url: "/users/me/settings",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["UserSettings"],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
} = settingsApi;

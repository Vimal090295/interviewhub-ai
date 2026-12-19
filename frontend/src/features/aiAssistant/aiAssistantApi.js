import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const aiAssistantApi = createApi({
  reducerPath: "aiAssistantApi",

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_API_URL}/ai/conversations`,
    credentials: "include",

    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;

      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),

  tagTypes: ["Conversation", "Messages"],

  endpoints: (builder) => ({
    getConversations: builder.query({
      query: () => "/",
      providesTags: ["Conversation"],
    }),

    getConversation: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [
        { type: "Messages", id },
      ],
    }),

    createConversation: builder.mutation({
      query: (body) => ({
        url: "/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Conversation"],
    }),

    sendMessage: builder.mutation({
      query: ({ conversationId, message, documentIds }) => ({
        url: `/${conversationId}/messages`,
        method: "POST",
        body: { message, documentIds },
      }),
      invalidatesTags: (result, error, { conversationId }) => [
        "Conversation",
        { type: "Messages", id: conversationId },
      ],
    }),

    deleteConversation: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Conversation"],
    }),
  }),
});

export const {
  useGetConversationsQuery,
  useGetConversationQuery,
  useCreateConversationMutation,
  useSendMessageMutation,
  useDeleteConversationMutation,
} = aiAssistantApi;

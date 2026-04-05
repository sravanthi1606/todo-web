import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/";

export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({ baseUrl: API_URL ,
     prepareHeaders: (headers, { extra, endpoint }) => {
        headers.set('Content-Type', 'application/json');
        return headers;
      }
  }),
  tagTypes: ["Todo"],
  endpoints: (builder) => ({
    getTodos: builder.query({
      query: () => "api/todos",
      providesTags: ["Todo"],
    }),
    createTodo: builder.mutation({
      query: (body) => ({
        url: "api/todos",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Todo"],
    }),
    updateTodo: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/todos/${id}`,
        method: "PATCH",
        body: { body },
      }),
      invalidatesTags: ["Todo"],
    }),
    completeTodo: builder.mutation({
      query: (id) => ({
        url: `api/todos/${id}/complete`,
        method: "PATCH",
      }),
      invalidatesTags: ["Todo"],
    }),
    deleteTodo: builder.mutation({
      query: (id) => ({
        url: `api/todos/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todo"],
    }),
  }),
});

export const {
  useGetTodosQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useCompleteTodoMutation,
  useDeleteTodoMutation,
} = todoApi;

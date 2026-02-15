import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const POSTS_API = 'postsApi';
const POSTS_API_URL = 'https://jsonplaceholder.typicode.com';

export interface Post {
  id: number
  userId: number
  title: string
  body: string
}

export const postsApi = createApi({
  reducerPath: POSTS_API,
  baseQuery: fetchBaseQuery({
    baseUrl: POSTS_API_URL,
  }),
  endpoints: (builder) => ({
    getPosts: builder.query<Post[], void>({
      query: () => '/posts',
    }),

    getPostById: builder.query<Post, number>({
      query: (id) => `/posts/${id}`,
    }),
  }),
})

export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
} = postsApi
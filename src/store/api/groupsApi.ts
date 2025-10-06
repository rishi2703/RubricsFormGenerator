import { group, groupId, groupWithId } from '@/types';
import apiSlice from './apiSlice';

export const groupApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    GroupItem: builder.mutation<group, group>({
      query: (body) => ({
        url: '/groups',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Data'],
    }),
    GroupData: builder.query<groupWithId[], void>({
      query: (params) => ({
        url: '/groups',
        method: 'GET',
        params,
      }),
    }),
    DeleteGroup: builder.mutation<groupId, groupId>({
      query: ({ id }) => ({
        url: `/groups/${id}`,
        method: 'DELETE',
      }),
    }),
    EditGroup: builder.mutation<group, groupWithId>({
      query: ({ id, title }) => ({
        url: `/groups/${id}`,
        method: 'PATCH',
        body: { title },
      }),
    }),
  }),
});

export const {
  useGroupItemMutation,
  useGroupDataQuery,
  useDeleteGroupMutation,
  useEditGroupMutation,
} = groupApi;

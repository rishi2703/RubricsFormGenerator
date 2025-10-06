import toast from 'react-hot-toast';
import { apiSlice } from './apiSlice';
import { UserManagementData, GetUsersParams, UserApiResponse, UserInfoByNameId } from '@/types';

export const userApi = apiSlice.injectEndpoints({

  endpoints: (builder) => ({
    getUsers: builder.query<UserApiResponse<UserManagementData[]>, GetUsersParams>({
      query: ({ skip, take, search }) => ({
        url: '/users',
        params: { skip, take, ...(search ? { search } : {}), _t: Date.now() },
      }),
      providesTags: ['User'],
    }),
    getUserByIdAndName: builder.query<UserInfoByNameId, { userId?: string; username?: string }>({
      query: ({ userId, username }) => {
        const params: { userId?: string; username?: string } = {};
        if (userId) params.userId = userId;
        if (username) params.username = username;

        return {
          url: `/users/activity/info`,
          params,
          method: 'GET',
        };
      },
      providesTags: (_result, _error, { userId }) => (userId ? [{ type: 'User', id: userId }] : []),
    }),
    statusUpdate: builder.mutation<any, { userId: number; status: string }>({
      query: ({ userId, status }) => ({
        url: `/users/${userId}/${status}`,
        method: 'POST',
        body: { status },
      }),
      async onQueryStarted({ userId, status }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          userApi.util.updateQueryData('getUsers', { skip: 0, take: 10, search: '' }, (draft) => {
            const user = draft.data.find((u) => u.id === userId);
            if (user) {
              user.status = status; 
            }
          })
        );
        try {
          await queryFulfilled;
          toast.success(`User status updated to "${status}"`);
        } catch {
          patchResult.undo();
          toast.error('Failed to update user status');
        }
      },
    }),
  }),
});

export const {
  useGetUsersQuery,
  useStatusUpdateMutation,
  useLazyGetUserByIdAndNameQuery,
  useLazyGetUsersQuery,
} = userApi;

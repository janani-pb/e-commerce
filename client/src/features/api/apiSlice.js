import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: '/api',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.accessToken;
    if (token) headers.set('authorization', `Bearer ${token}`);
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result?.error?.status === 401 && result?.error?.data?.expired) {
    const refreshToken = api.getState().auth.refreshToken;
    const refreshResult = await baseQuery(
      { url: '/auth/refresh', method: 'POST', body: { refreshToken } },
      api, extraOptions
    );

    if (refreshResult?.data) {
      api.dispatch({ type: 'auth/setTokens', payload: refreshResult.data });
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch({ type: 'auth/logout' });
    }
  }
  return result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Products', 'Orders', 'Conversations', 'Reviews', 'Shop', 'Categories'],
  endpoints: (builder) => ({
    // Auth
    register: builder.mutation({ query: (data) => ({ url: '/auth/register', method: 'POST', body: data }) }),
    login: builder.mutation({ query: (data) => ({ url: '/auth/login', method: 'POST', body: data }) }),
    getMe: builder.query({ query: () => '/auth/me' }),

    // Products
    getFeed: builder.query({
      query: (params) => ({ url: '/products/feed', params }),
      providesTags: ['Products'],
    }),
    getProduct: builder.query({ query: (slug) => `/products/${slug}` }),
    getMyProducts: builder.query({ query: (params) => ({ url: '/products/my-products', params }), providesTags: ['Products'] }),
    getShopProducts: builder.query({ query: ({ shopId, ...params }) => ({ url: `/products/shop/${shopId}`, params }) }),
    createProduct: builder.mutation({
      query: (data) => ({ url: '/products', method: 'POST', body: data }),
      invalidatesTags: ['Products'],
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...data }) => ({ url: `/products/${id}`, method: 'PUT', body: data }),
      invalidatesTags: ['Products'],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({ url: `/products/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Products'],
    }),
    searchProducts: builder.query({ query: (params) => ({ url: '/products/search', params }) }),

    // Shops
    getShop: builder.query({ query: (slug) => `/shops/${slug}`, providesTags: ['Shop'] }),
    updateMyShop: builder.mutation({
      query: (data) => ({ url: '/shops/my-shop', method: 'PUT', body: data }),
      invalidatesTags: ['Shop'],
    }),
    getNearbyShops: builder.query({ query: (params) => ({ url: '/shops/nearby', params }) }),
    getSavedSuppliers: builder.query({ query: () => '/shops/saved', providesTags: ['Shop'] }),
    saveSupplier: builder.mutation({
      query: (id) => ({ url: `/shops/${id}/save`, method: 'POST' }),
      invalidatesTags: ['Shop'],
    }),
    unsaveSupplier: builder.mutation({
      query: (id) => ({ url: `/shops/${id}/unsave`, method: 'DELETE' }),
      invalidatesTags: ['Shop'],
    }),

    // Orders
    placeOrder: builder.mutation({
      query: (data) => ({ url: '/orders', method: 'POST', body: data }),
      invalidatesTags: ['Orders'],
    }),
    getMyOrders: builder.query({ query: (params) => ({ url: '/orders/my-orders', params }), providesTags: ['Orders'] }),
    getReceivedOrders: builder.query({ query: (params) => ({ url: '/orders/received', params }), providesTags: ['Orders'] }),
    getOrder: builder.query({ query: (id) => `/orders/${id}` }),
    updateOrderStatus: builder.mutation({
      query: ({ id, ...data }) => ({ url: `/orders/${id}/status`, method: 'PUT', body: data }),
      invalidatesTags: ['Orders'],
    }),
    cancelOrder: builder.mutation({
      query: (id) => ({ url: `/orders/${id}/cancel`, method: 'PUT' }),
      invalidatesTags: ['Orders'],
    }),

    // Chat
    getConversations: builder.query({ query: () => '/conversations', providesTags: ['Conversations'] }),
    getMessages: builder.query({ query: ({ id, ...params }) => ({ url: `/conversations/${id}/messages`, params }) }),
    startConversation: builder.mutation({
      query: ({ userId, ...data }) => ({ url: `/conversations/start/${userId}`, method: 'POST', body: data }),
      invalidatesTags: ['Conversations'],
    }),

    // Reviews
    createReview: builder.mutation({
      query: ({ shopId, ...data }) => ({ url: `/reviews/shop/${shopId}`, method: 'POST', body: data }),
      invalidatesTags: ['Reviews'],
    }),
    getShopReviews: builder.query({ query: ({ shopId, ...params }) => ({ url: `/reviews/shop/${shopId}`, params }), providesTags: ['Reviews'] }),

    // Categories
    getCategories: builder.query({ query: () => '/categories', providesTags: ['Categories'] }),
    seedCategories: builder.mutation({ query: () => ({ url: '/categories/seed', method: 'POST' }) }),

    // Admin
    getAdminStats: builder.query({ query: () => '/admin/stats' }),
    getAdminUsers: builder.query({ query: (params) => ({ url: '/admin/users', params }) }),
    verifyShop: builder.mutation({
      query: (id) => ({ url: `/admin/users/${id}/verify`, method: 'PUT' }),
    }),
    toggleBan: builder.mutation({
      query: (id) => ({ url: `/admin/users/${id}/ban`, method: 'PUT' }),
    }),
  }),
});

export const {
  useRegisterMutation, useLoginMutation, useGetMeQuery,
  useGetFeedQuery, useGetProductQuery, useGetMyProductsQuery, useGetShopProductsQuery,
  useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation, useSearchProductsQuery,
  useGetShopQuery, useUpdateMyShopMutation, useGetNearbyShopsQuery, useGetSavedSuppliersQuery,
  useSaveSupplierMutation, useUnsaveSupplierMutation,
  usePlaceOrderMutation, useGetMyOrdersQuery, useGetReceivedOrdersQuery, useGetOrderQuery,
  useUpdateOrderStatusMutation, useCancelOrderMutation,
  useGetConversationsQuery, useGetMessagesQuery, useStartConversationMutation,
  useCreateReviewMutation, useGetShopReviewsQuery,
  useGetCategoriesQuery, useSeedCategoriesMutation,
  useGetAdminStatsQuery, useGetAdminUsersQuery, useVerifyShopMutation, useToggleBanMutation,
} = apiSlice;

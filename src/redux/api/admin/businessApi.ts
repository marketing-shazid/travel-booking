import { tagTypes } from "@/redux/tag-types";
import { baseApi } from "../baseApi";
import { buildResponse } from "@/lib";

export const businessApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getVarifyChannel: build.query({
      query: (arg?: Record<string, any>) => ({
        url: "/admin/business-verifications",
        method: "GET",
        params: arg,
      }),
      providesTags: [tagTypes.businessVerification],
      transformResponse: (res: any) => {
        return buildResponse(res?.data);
      },
    }),
    storeVarify: build.mutation({
      query: (data) => ({
        url: "/business-verifications",
        method: "POST",
        ContentType: "multipart/form-data",
        data,
      }),
      invalidatesTags: [tagTypes.businessVerification],
    }),
    channelVarifyDelete: build.mutation({
      query: (id) => ({
        url: `/admin/business-verifications/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.businessVerification],
    }),
     channelVarifyAccept: build.mutation({
      query: ({ id, data }) => ({
        url: `/admin/business-verifications/${id}`,
        method: "POST",
        ContentType: "multipart/form-data",
        data,
      }),
      invalidatesTags: [tagTypes.businessVerification],
    }),
  }),
});

export const {
  useGetVarifyChannelQuery,
  useStoreVarifyMutation,
  useChannelVarifyDeleteMutation,
  useChannelVarifyAcceptMutation,
} = businessApi;

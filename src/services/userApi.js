import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
    reducerPath: "userApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "https://dummyjson.com/",
    }),

    endpoints: (builder) => ({
        getUsers: builder.query({
            query: ({ page = 1, limit = 10 }) => {
                const skip = (page - 1) * limit;

                return `users?limit=${limit}&skip=${skip}`;
            },
        }),

        getAllUsers: builder.query({
            query: () => "users?limit=1000",
        })
    }),

   
});

export const { useGetUsersQuery,useGetAllUsersQuery } = userApi;
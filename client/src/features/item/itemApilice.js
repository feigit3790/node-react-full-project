import apiSlice from "../../app/apiSlice";

const itemApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getItems: build.query({
            query: () => ({
                url: 'api/item'
            }),
            providesTags: ["Users"]
        }),
        addItem: build.mutation({
            query: (item) => ({
                url: 'api/item',
                method: "POST",
                body: item
            }),
            invalidatesTags: ["Users"]
        }),
        deleteItem: build.mutation({
            query: (item) => ({
                url: 'api/item/' + item,
                method: "DELETE"
            }),
            invalidatesTags: ["item"]
        }),
        updateItem: build.mutation({
            query: (item) => ({
                url: 'api/item',
                method: "PUT",
                body: item
            }),
            invalidatesTags: ["item"]
        })
    }),
})
export const { useGetItemsQuery, useAddItemMutation, useDeleteItemMutation, useUpdateItemMutation } = itemApiSlice
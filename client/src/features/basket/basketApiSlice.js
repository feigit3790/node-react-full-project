import apiSlice from "../../app/apiSlice"

const basketApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getBasket: build.query({
            query: () => ({
                url: 'api/basket'
            }),
           providesTags: ["basket"]
        }),
        addBasket: build.mutation({
            query: (basket) => ({
                url: 'api/basket',
                method: "POST",
                body: basket
            }),
            invalidatesTags: ["basket"]
        }),
        deleteProductFromBasket: build.mutation({
            query: (_id) => ({
                url: 'api/basket/' + _id,
                method: "DELETE"
            }),
            invalidatesTags:["basket"]
        })

    })
})

export const { useGetBasketQuery, useAddBasketMutation,useDeleteProductFromBasketMutation } = basketApiSlice
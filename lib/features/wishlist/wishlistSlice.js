import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {
        productIds: [],
        loaded: false,
    },
    reducers: {
        toggleWishlist: (state, action) => {
            const { productId } = action.payload
            if (state.productIds.includes(productId)) {
                state.productIds = state.productIds.filter(id => id !== productId)
            } else {
                state.productIds.push(productId)
            }
        },
        setWishlist: (state, action) => {
            state.productIds = action.payload
            state.loaded = true
        },
    }
})

export const { toggleWishlist, setWishlist } = wishlistSlice.actions

export default wishlistSlice.reducer

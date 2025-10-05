import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Recipe } from '../types'

interface FavoritesState {
    favorites: Recipe[]
    loading: boolean
    error: string | null
}

const initialState: FavoritesState = {
    favorites: [],
    loading: false,
    error: null,
}

export const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        addToFavorites: (state, action: PayloadAction<Recipe>) => {
            const exists = state.favorites.find(recipe => recipe.id === action.payload.id)
            if (!exists) {
                state.favorites.push(action.payload)
            }
        },
        removeFromFavorites: (state, action: PayloadAction<string>) => {
            state.favorites = state.favorites.filter(recipe => recipe.id !== action.payload)
        },
        clearFavorites: (state) => {
            state.favorites = []
        },
    },
})

export const { addToFavorites, removeFromFavorites, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
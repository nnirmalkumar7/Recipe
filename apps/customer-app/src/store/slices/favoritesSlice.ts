import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Recipe } from '../../../../../shared/types'

interface FavoritesState {
    favorites: Recipe[]
    loading: boolean
    error: string | null
}

const initialState: FavoritesState = {
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
    loading: false,
    error: null,
}

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        addToFavorites: (state, action: PayloadAction<Recipe>) => {
            const exists = state.favorites.find(recipe => recipe.id === action.payload.id)
            if (!exists) {
                state.favorites.push(action.payload)
                localStorage.setItem('favorites', JSON.stringify(state.favorites))
            }
        },
        removeFromFavorites: (state, action: PayloadAction<string>) => {
            state.favorites = state.favorites.filter(recipe => recipe.id !== action.payload)
            localStorage.setItem('favorites', JSON.stringify(state.favorites))
        },
        clearFavorites: (state) => {
            state.favorites = []
            localStorage.removeItem('favorites')
        },
    },
})

export const { addToFavorites, removeFromFavorites, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
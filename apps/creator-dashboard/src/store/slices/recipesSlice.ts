import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Recipe } from '../../../../../shared/types'

interface RecipesState {
    recipes: Recipe[]
    currentRecipe: Recipe | null
    loading: boolean
    error: string | null
}

const initialState: RecipesState = {
    recipes: [],
    currentRecipe: null,
    loading: false,
    error: null,
}

const recipesSlice = createSlice({
    name: 'recipes',
    initialState,
    reducers: {
        setRecipes: (state, action: PayloadAction<Recipe[]>) => {
            state.recipes = action.payload
        },
        setCurrentRecipe: (state, action: PayloadAction<Recipe | null>) => {
            state.currentRecipe = action.payload
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload
        },
    },
})

export const { setRecipes, setCurrentRecipe, setLoading, setError } = recipesSlice.actions
export default recipesSlice.reducer
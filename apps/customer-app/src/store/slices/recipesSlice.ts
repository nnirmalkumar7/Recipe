import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { Recipe, SearchFilters, PaginatedResponse } from '../../../../../shared/types'
// import { recipeApi } from '../services/api'

interface RecipesState {
    recipes: Recipe[]
    featuredRecipes: Recipe[]
    searchResults: Recipe[]
    currentRecipe: Recipe | null
    filters: SearchFilters
    loading: boolean
    error: string | null
    pagination: {
        currentPage: number
        totalPages: number
        totalItems: number
    }
}

const initialState: RecipesState = {
    recipes: [],
    featuredRecipes: [],
    searchResults: [],
    currentRecipe: null,
    filters: {
        query: '',
        cuisineType: [],
        difficulty: [],
        tags: [],
        sortBy: 'relevance',
        sortOrder: 'desc',
    },
    loading: false,
    error: null,
    pagination: {
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
    },
}

// Async thunks
export const fetchRecipes = createAsyncThunk(
    'recipes/fetchRecipes',
    async (params: { page?: number; limit?: number; filters?: SearchFilters }) => {
        // Mock data for now
        return {
            data: [],
            total: 0,
            page: params.page || 1,
            limit: params.limit || 12,
            totalPages: 0
        }
    }
)

export const fetchFeaturedRecipes = createAsyncThunk(
    'recipes/fetchFeaturedRecipes',
    async () => {
        // Mock data for now
        return []
    }
)

export const fetchRecipeById = createAsyncThunk(
    'recipes/fetchRecipeById',
    async (_id: string) => {
        // Mock data for now
        return null
    }
)

export const searchRecipes = createAsyncThunk(
    'recipes/searchRecipes',
    async (params: { filters: SearchFilters; page?: number; limit?: number }) => {
        // Mock data for now
        return {
            data: [],
            total: 0,
            page: params.page || 1,
            limit: params.limit || 12,
            totalPages: 0
        }
    }
)

const recipesSlice = createSlice({
    name: 'recipes',
    initialState,
    reducers: {
        setFilters: (state, action: PayloadAction<Partial<SearchFilters>>) => {
            state.filters = { ...state.filters, ...action.payload }
        },
        clearFilters: (state) => {
            state.filters = initialState.filters
        },
        clearCurrentRecipe: (state) => {
            state.currentRecipe = null
        },
        clearError: (state) => {
            state.error = null
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch recipes
            .addCase(fetchRecipes.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchRecipes.fulfilled, (state, action: PayloadAction<PaginatedResponse<Recipe>>) => {
                state.loading = false
                state.recipes = action.payload.data
                state.pagination = {
                    currentPage: action.payload.page,
                    totalPages: action.payload.totalPages,
                    totalItems: action.payload.total,
                }
            })
            .addCase(fetchRecipes.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Failed to fetch recipes'
            })
            // Fetch featured recipes
            .addCase(fetchFeaturedRecipes.fulfilled, (state, action: PayloadAction<Recipe[]>) => {
                state.featuredRecipes = action.payload
            })
            // Fetch recipe by ID
            .addCase(fetchRecipeById.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchRecipeById.fulfilled, (state, action) => {
                state.loading = false
                state.currentRecipe = action.payload
            })
            .addCase(fetchRecipeById.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Failed to fetch recipe'
            })
            // Search recipes
            .addCase(searchRecipes.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(searchRecipes.fulfilled, (state, action: PayloadAction<PaginatedResponse<Recipe>>) => {
                state.loading = false
                state.searchResults = action.payload.data
                state.pagination = {
                    currentPage: action.payload.page,
                    totalPages: action.payload.totalPages,
                    totalItems: action.payload.total,
                }
            })
            .addCase(searchRecipes.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Failed to search recipes'
            })
    },
})

export const { setFilters, clearFilters, clearCurrentRecipe, clearError } = recipesSlice.actions
export default recipesSlice.reducer
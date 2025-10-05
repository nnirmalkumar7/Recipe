import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Recipe, User } from '../../../../../shared/types'

export interface PendingRecipe extends Recipe {
    submittedBy: User
    submittedAt: string
    reviewStatus: 'pending' | 'approved' | 'rejected'
    reviewNotes?: string
}

interface AdminState {
    pendingRecipes: PendingRecipe[]
    users: User[]
    statistics: {
        totalRecipes: number
        pendingReviews: number
        totalUsers: number
        approvedToday: number
    }
    loading: boolean
    error: string | null
}

const initialState: AdminState = {
    pendingRecipes: [],
    users: [],
    statistics: {
        totalRecipes: 0,
        pendingReviews: 0,
        totalUsers: 0,
        approvedToday: 0,
    },
    loading: false,
    error: null,
}

const adminSlice = createSlice({
    name: 'admin',
    initialState,
    reducers: {
        setPendingRecipes: (state, action: PayloadAction<PendingRecipe[]>) => {
            state.pendingRecipes = action.payload
        },
        approveRecipe: (state, action: PayloadAction<{ id: string; notes?: string }>) => {
            const recipe = state.pendingRecipes.find(r => r.id === action.payload.id)
            if (recipe) {
                recipe.reviewStatus = 'approved'
                recipe.reviewNotes = action.payload.notes
            }
        },
        rejectRecipe: (state, action: PayloadAction<{ id: string; notes: string }>) => {
            const recipe = state.pendingRecipes.find(r => r.id === action.payload.id)
            if (recipe) {
                recipe.reviewStatus = 'rejected'
                recipe.reviewNotes = action.payload.notes
            }
        },
        setUsers: (state, action: PayloadAction<User[]>) => {
            state.users = action.payload
        },
        setStatistics: (state, action: PayloadAction<AdminState['statistics']>) => {
            state.statistics = action.payload
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload
        },
    },
})

export const {
    setPendingRecipes,
    approveRecipe,
    rejectRecipe,
    setUsers,
    setStatistics,
    setLoading,
    setError,
} = adminSlice.actions

export default adminSlice.reducer
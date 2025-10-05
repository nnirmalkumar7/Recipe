import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { User } from '../../../../../shared/types'

interface AuthState {
    user: User | null
    token: string | null
    isAuthenticated: boolean
    isAdmin: boolean
    loading: boolean
    error: string | null
}

const initialState: AuthState = {
    user: null,
    token: localStorage.getItem('admin_token'),
    isAuthenticated: false,
    isAdmin: false,
    loading: false,
    error: null,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginStart: (state) => {
            state.loading = true
            state.error = null
        },
        loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
            state.loading = false
            state.user = action.payload.user
            state.token = action.payload.token
            state.isAuthenticated = true
            state.isAdmin = action.payload.user.role === 'admin'
            localStorage.setItem('admin_token', action.payload.token)
        },
        loginFailure: (state, action: PayloadAction<string>) => {
            state.loading = false
            state.error = action.payload
            state.isAuthenticated = false
            state.isAdmin = false
        },
        logout: (state) => {
            state.user = null
            state.token = null
            state.isAuthenticated = false
            state.isAdmin = false
            localStorage.removeItem('admin_token')
        },
        clearError: (state) => {
            state.error = null
        },
    },
})

export const { loginStart, loginSuccess, loginFailure, logout, clearError } = authSlice.actions
export default authSlice.reducer
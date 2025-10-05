import { configureStore } from '@reduxjs/toolkit'
import recipesReducer from './slices/recipesSlice.js'
import authReducer from './slices/authSlice.js'

export const store = configureStore({
    reducer: {
        recipes: recipesReducer,
        auth: authReducer,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
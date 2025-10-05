import { configureStore } from '@reduxjs/toolkit'
import recipesReducer from './slices/recipesSlice.js'
import authReducer from './slices/authSlice.js'
import favoritesReducer from './slices/favoritesSlice.js'

export const store = configureStore({
    reducer: {
        recipes: recipesReducer,
        auth: authReducer,
        favorites: favoritesReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST'],
            },
        }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// Type-safe hooks
import { TypedUseSelectorHook, useDispatch as useReduxDispatch, useSelector as useReduxSelector } from 'react-redux'

export const useAppDispatch = () => useReduxDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useReduxSelector
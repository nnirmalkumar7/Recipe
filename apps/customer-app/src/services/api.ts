import axios from 'axios'
import { Recipe, SearchFilters, PaginatedResponse, ApiResponse } from '../../../../shared/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export const recipeApi = {
    getRecipes: async (params: { page?: number; limit?: number; filters?: SearchFilters }): Promise<ApiResponse<PaginatedResponse<Recipe>>> => {
        const response = await api.get('/recipes', { params })
        return response.data
    },

    getFeaturedRecipes: async (): Promise<ApiResponse<Recipe[]>> => {
        const response = await api.get('/recipes/featured')
        return response.data
    },

    getRecipeById: async (id: string): Promise<ApiResponse<Recipe>> => {
        const response = await api.get(`/recipes/${id}`)
        return response.data
    },

    searchRecipes: async (params: { filters: SearchFilters; page?: number; limit?: number }): Promise<ApiResponse<PaginatedResponse<Recipe>>> => {
        const response = await api.post('/recipes/search', params)
        return response.data
    },

    getCuisineTypes: async (): Promise<ApiResponse<string[]>> => {
        const response = await api.get('/recipes/cuisine-types')
        return response.data
    },

    getTags: async (): Promise<ApiResponse<string[]>> => {
        const response = await api.get('/recipes/tags')
        return response.data
    },
}

export const authApi = {
    login: async (email: string, password: string) => {
        const response = await api.post('/auth/login', { email, password })
        return response.data
    },

    register: async (userData: { email: string; password: string; firstName: string; lastName: string; username: string }) => {
        const response = await api.post('/auth/register', userData)
        return response.data
    },

    refreshToken: async () => {
        const response = await api.post('/auth/refresh')
        return response.data
    },

    logout: async () => {
        const response = await api.post('/auth/logout')
        return response.data
    },
}

export default api
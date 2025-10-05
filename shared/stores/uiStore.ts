import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
    // Theme Management
    darkMode: boolean
    toggleDarkMode: () => void

    // Language Management
    language: 'en' | 'es' | 'fr' | 'de' | 'it'
    setLanguage: (lang: 'en' | 'es' | 'fr' | 'de' | 'it') => void

    // Modal Management
    isLoginModalOpen: boolean
    isRegisterModalOpen: boolean
    isRecipeModalOpen: boolean
    isFilterModalOpen: boolean
    openLoginModal: () => void
    closeLoginModal: () => void
    openRegisterModal: () => void
    closeRegisterModal: () => void
    openRecipeModal: () => void
    closeRecipeModal: () => void
    openFilterModal: () => void
    closeFilterModal: () => void
    closeAllModals: () => void

    // Layout Preferences
    sidebarCollapsed: boolean
    toggleSidebar: () => void

    // Recipe View Preferences
    recipeViewMode: 'grid' | 'list'
    setRecipeViewMode: (mode: 'grid' | 'list') => void

    // Search UI State
    searchHistory: string[]
    addToSearchHistory: (query: string) => void
    clearSearchHistory: () => void

    // Notification Preferences
    showNotifications: boolean
    notificationPosition: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
    toggleNotifications: () => void
    setNotificationPosition: (position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left') => void
}

export const useUIStore = create<UIState>()(
    persist(
        (set, get) => ({
            // Theme Management
            darkMode: false,
            toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

            // Language Management
            language: 'en',
            setLanguage: (lang) => set({ language: lang }),

            // Modal Management
            isLoginModalOpen: false,
            isRegisterModalOpen: false,
            isRecipeModalOpen: false,
            isFilterModalOpen: false,
            openLoginModal: () => set({ isLoginModalOpen: true }),
            closeLoginModal: () => set({ isLoginModalOpen: false }),
            openRegisterModal: () => set({ isRegisterModalOpen: true }),
            closeRegisterModal: () => set({ isRegisterModalOpen: false }),
            openRecipeModal: () => set({ isRecipeModalOpen: true }),
            closeRecipeModal: () => set({ isRecipeModalOpen: false }),
            openFilterModal: () => set({ isFilterModalOpen: true }),
            closeFilterModal: () => set({ isFilterModalOpen: false }),
            closeAllModals: () => set({
                isLoginModalOpen: false,
                isRegisterModalOpen: false,
                isRecipeModalOpen: false,
                isFilterModalOpen: false,
            }),

            // Layout Preferences
            sidebarCollapsed: false,
            toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

            // Recipe View Preferences
            recipeViewMode: 'grid',
            setRecipeViewMode: (mode) => set({ recipeViewMode: mode }),

            // Search UI State
            searchHistory: [],
            addToSearchHistory: (query) => {
                const { searchHistory } = get()
                const filteredHistory = searchHistory.filter(item => item !== query)
                const newHistory = [query, ...filteredHistory].slice(0, 10) // Keep last 10 searches
                set({ searchHistory: newHistory })
            },
            clearSearchHistory: () => set({ searchHistory: [] }),

            // Notification Preferences
            showNotifications: true,
            notificationPosition: 'top-right',
            toggleNotifications: () => set((state) => ({ showNotifications: !state.showNotifications })),
            setNotificationPosition: (position) => set({ notificationPosition: position }),
        }),
        {
            name: 'recipe-ui-preferences',
            partialize: (state) => ({
                darkMode: state.darkMode,
                language: state.language,
                sidebarCollapsed: state.sidebarCollapsed,
                recipeViewMode: state.recipeViewMode,
                searchHistory: state.searchHistory,
                showNotifications: state.showNotifications,
                notificationPosition: state.notificationPosition,
            }),
        }
    )
)
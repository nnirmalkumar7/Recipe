import express from 'express'
import cors from 'cors'
import { Recipe, SearchFilters, PaginatedResponse } from '@shared/types'

const app = express()
const PORT = process.env.PORT || 8001

app.use(cors())
app.use(express.json())

// Mock recipe data
const mockRecipes: Recipe[] = [
    {
        id: '1',
        title: 'Classic Spaghetti Carbonara',
        description: 'A traditional Italian pasta dish with eggs, cheese, and pancetta.',
        ingredients: [
            { id: '1', name: 'Spaghetti', quantity: 400, unit: 'g' },
            { id: '2', name: 'Eggs', quantity: 4, unit: 'large' },
            { id: '3', name: 'Pancetta', quantity: 200, unit: 'g' },
            { id: '4', name: 'Parmesan cheese', quantity: 100, unit: 'g' },
            { id: '5', name: 'Black pepper', quantity: 1, unit: 'tsp' }
        ],
        instructions: [
            'Cook spaghetti according to package instructions until al dente.',
            'While pasta cooks, fry pancetta until crispy.',
            'Beat eggs with grated Parmesan and black pepper.',
            'Drain pasta, reserving some cooking water.',
            'Toss hot pasta with egg mixture, adding pasta water as needed.',
            'Serve immediately with extra Parmesan.'
        ],
        cookingTime: 20,
        prepTime: 10,
        servings: 4,
        difficulty: 'Medium' as const,
        cuisineType: 'Italian',
        tags: ['pasta', 'italian', 'quick', 'dinner'],
        images: ['https://example.com/carbonara.jpg'],
        createdAt: new Date(),
        updatedAt: new Date(),
        authorId: 'user1',
        status: 'published' as const
    },
    {
        id: '2',
        title: 'Chicken Teriyaki Bowl',
        description: 'Delicious Japanese-inspired chicken bowl with vegetables.',
        ingredients: [
            { id: '1', name: 'Chicken breast', quantity: 500, unit: 'g' },
            { id: '2', name: 'Soy sauce', quantity: 3, unit: 'tbsp' },
            { id: '3', name: 'Mirin', quantity: 2, unit: 'tbsp' },
            { id: '4', name: 'Sugar', quantity: 1, unit: 'tbsp' },
            { id: '5', name: 'Rice', quantity: 2, unit: 'cups' }
        ],
        instructions: [
            'Cut chicken into bite-sized pieces.',
            'Make teriyaki sauce by combining soy sauce, mirin, and sugar.',
            'Cook rice according to package instructions.',
            'Cook chicken in a pan until golden.',
            'Add teriyaki sauce and simmer until thickened.',
            'Serve over rice with vegetables.'
        ],
        cookingTime: 25,
        prepTime: 15,
        servings: 3,
        difficulty: 'Easy' as const,
        cuisineType: 'Japanese',
        tags: ['chicken', 'asian', 'bowl', 'healthy'],
        images: ['https://example.com/teriyaki.jpg'],
        createdAt: new Date(),
        updatedAt: new Date(),
        authorId: 'user2',
        status: 'published' as const
    }
]

// Get all recipes
app.get('/', (req, res) => {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 12
    const offset = (page - 1) * limit

    const paginatedRecipes = mockRecipes.slice(offset, offset + limit)

    const response: PaginatedResponse<Recipe> = {
        data: paginatedRecipes,
        total: mockRecipes.length,
        page,
        limit,
        totalPages: Math.ceil(mockRecipes.length / limit)
    }

    res.json({
        success: true,
        data: response
    })
})

// Get featured recipes
app.get('/featured', (req, res) => {
    const featuredRecipes = mockRecipes.slice(0, 4)

    res.json({
        success: true,
        data: featuredRecipes
    })
})

// Get recipe by ID
app.get('/:id', (req, res) => {
    const recipe = mockRecipes.find(r => r.id === req.params.id)

    if (!recipe) {
        return res.status(404).json({
            success: false,
            error: 'Recipe not found'
        })
    }

    res.json({
        success: true,
        data: recipe
    })
})

// Search recipes
app.post('/search', (req, res) => {
    const { filters, page = 1, limit = 12 } = req.body
    const offset = (page - 1) * limit

    let filteredRecipes = mockRecipes

    if (filters.query) {
        const query = filters.query.toLowerCase()
        filteredRecipes = filteredRecipes.filter(recipe =>
            recipe.title.toLowerCase().includes(query) ||
            recipe.description.toLowerCase().includes(query) ||
            recipe.tags.some(tag => tag.toLowerCase().includes(query))
        )
    }

    if (filters.cuisineType && filters.cuisineType.length > 0) {
        filteredRecipes = filteredRecipes.filter(recipe =>
            filters.cuisineType.includes(recipe.cuisineType)
        )
    }

    const paginatedRecipes = filteredRecipes.slice(offset, offset + limit)

    const response: PaginatedResponse<Recipe> = {
        data: paginatedRecipes,
        total: filteredRecipes.length,
        page,
        limit,
        totalPages: Math.ceil(filteredRecipes.length / limit)
    }

    res.json({
        success: true,
        data: response
    })
})

// Get cuisine types
app.get('/meta/cuisine-types', (req, res) => {
    const cuisineTypes = [...new Set(mockRecipes.map(r => r.cuisineType))]

    res.json({
        success: true,
        data: cuisineTypes
    })
})

// Get tags
app.get('/meta/tags', (req, res) => {
    const allTags = mockRecipes.flatMap(r => r.tags)
    const uniqueTags = [...new Set(allTags)]

    res.json({
        success: true,
        data: uniqueTags
    })
})

app.listen(PORT, () => {
    console.log(`🍳 Recipe Service running on port ${PORT}`)
})
import express from 'express'
import cors from 'cors'
import { RecipeStatus } from '@shared/types'

const app = express()
const PORT = process.env.PORT || 8003

app.use(cors())
app.use(express.json())

// Simplified recipe interface for workflow service
interface WorkflowRecipe {
    id: string
    title: string
    description: string
    ingredients: string[]
    instructions: string[]
    prepTime: number
    cookingTime: number
    servings: number
    difficulty: 'Easy' | 'Medium' | 'Hard'
    cuisineType: string
    tags: string[]
    images: string[]
    authorId: string
    createdAt: Date
    updatedAt: Date
    status: RecipeStatus
    submittedAt: Date
    reviewedAt?: Date
    publishedAt?: Date
    reviewNotes?: string
    submittedBy: string
}// Mock database with workflow recipes
const recipes: WorkflowRecipe[] = [
    {
        id: '1',
        title: 'Classic Chocolate Chip Cookies',
        description: 'The perfect chewy chocolate chip cookies that everyone loves',
        ingredients: [
            '2¼ cups all-purpose flour',
            '1 tsp baking soda',
            '1 tsp salt',
            '1 cup butter, softened',
            '¾ cup granulated sugar',
            '¾ cup brown sugar',
            '2 large eggs',
            '2 tsp vanilla extract',
            '2 cups chocolate chips'
        ],
        instructions: [
            'Preheat oven to 375°F (190°C)',
            'Mix flour, baking soda and salt in bowl',
            'Beat butter and sugars until creamy',
            'Add eggs and vanilla; beat well',
            'Gradually blend in flour mixture',
            'Stir in chocolate chips',
            'Drop by rounded tablespoons onto ungreased cookie sheets',
            'Bake 9 to 11 minutes or until golden brown'
        ],
        prepTime: 15,
        cookingTime: 10,
        servings: 48,
        difficulty: 'Easy',
        cuisineType: 'dessert',
        tags: ['cookies', 'chocolate', 'baking', 'sweet'],
        images: ['https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600'],
        authorId: 'creator1',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
        status: 'published',
        submittedAt: new Date('2024-01-15'),
        reviewedAt: new Date('2024-01-16'),
        publishedAt: new Date('2024-01-17'),
        submittedBy: 'creator1'
    },
    {
        id: '2',
        title: 'Homemade Pizza Margherita',
        description: 'Authentic Italian pizza with fresh basil and mozzarella',
        ingredients: [
            '2 cups all-purpose flour',
            '1 tsp active dry yeast',
            '1 tsp salt',
            '¾ cup warm water',
            '2 tbsp olive oil',
            '½ cup pizza sauce',
            '8 oz fresh mozzarella',
            'Fresh basil leaves',
            'Salt and pepper to taste'
        ],
        instructions: [
            'Mix flour, yeast, and salt in a large bowl',
            'Add warm water and olive oil; mix until dough forms',
            'Knead dough for 8-10 minutes until smooth',
            'Let rise for 1 hour in oiled bowl',
            'Roll out dough and transfer to pizza stone',
            'Spread sauce, add cheese and seasonings',
            'Bake at 475°F for 12-15 minutes',
            'Top with fresh basil before serving'
        ],
        prepTime: 20,
        cookingTime: 15,
        servings: 4,
        difficulty: 'Medium',
        cuisineType: 'Italian',
        tags: ['pizza', 'italian', 'homemade', 'cheese'],
        images: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600'],
        authorId: 'creator1',
        createdAt: new Date('2024-01-18'),
        updatedAt: new Date('2024-01-18'),
        status: 'under_review',
        submittedAt: new Date('2024-01-18'),
        submittedBy: 'creator1'
    },
    {
        id: '3',
        title: 'Fresh Garden Salad',
        description: 'A crisp and refreshing salad with seasonal vegetables',
        ingredients: [
            '4 cups mixed greens',
            '1 cucumber, sliced',
            '2 tomatoes, chopped',
            '1 red onion, thinly sliced',
            '1 bell pepper, diced',
            '¼ cup olive oil',
            '2 tbsp balsamic vinegar',
            'Salt and pepper to taste',
            '¼ cup crumbled feta cheese'
        ],
        instructions: [
            'Wash and dry all vegetables thoroughly',
            'Combine mixed greens in a large bowl',
            'Add cucumber, tomatoes, onion, and bell pepper',
            'Whisk together olive oil and balsamic vinegar',
            'Season dressing with salt and pepper',
            'Drizzle dressing over salad',
            'Toss gently to combine',
            'Top with crumbled feta cheese'
        ],
        prepTime: 15,
        cookingTime: 0,
        servings: 4,
        difficulty: 'Easy',
        cuisineType: 'Mediterranean',
        tags: ['healthy', 'vegetarian', 'fresh', 'quick'],
        images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600'],
        authorId: 'creator1',
        createdAt: new Date('2024-01-20'),
        updatedAt: new Date('2024-01-20'),
        status: 'draft',
        submittedAt: new Date('2024-01-20'),
        submittedBy: 'creator1'
    }
]

// Get all recipes with optional workflow status filter
app.get('/recipes', (req, res) => {
    try {
        const { status, author, page = 1, limit = 10 } = req.query

        let filteredRecipes = [...recipes]

        // Filter by workflow status
        if (status) {
            filteredRecipes = filteredRecipes.filter(recipe =>
                recipe.status === status
            )
        }

        // Filter by author
        if (author) {
            filteredRecipes = filteredRecipes.filter(recipe =>
                recipe.submittedBy === author
            )
        }

        // Pagination
        const startIndex = (Number(page) - 1) * Number(limit)
        const endIndex = startIndex + Number(limit)
        const paginatedRecipes = filteredRecipes.slice(startIndex, endIndex)

        res.json({
            success: true,
            data: {
                recipes: paginatedRecipes,
                pagination: {
                    page: Number(page),
                    limit: Number(limit),
                    total: filteredRecipes.length,
                    totalPages: Math.ceil(filteredRecipes.length / Number(limit))
                }
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to fetch recipes'
        })
    }
})

// Get recipe by ID
app.get('/recipes/:id', (req, res) => {
    try {
        const { id } = req.params
        const recipe = recipes.find(r => r.id === id)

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
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to fetch recipe'
        })
    }
})

// Submit new recipe
app.post('/recipes', (req, res) => {
    try {
        const recipeData = req.body

        const newRecipe: WorkflowRecipe = {
            id: Date.now().toString(),
            ...recipeData,
            createdAt: new Date(),
            workflowStatus: 'draft',
            submittedAt: new Date(),
            submittedBy: req.body.submittedBy || 'unknown'
        }

        recipes.push(newRecipe)

        res.status(201).json({
            success: true,
            data: newRecipe
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to create recipe'
        })
    }
})

// Update recipe
app.put('/recipes/:id', (req, res) => {
    try {
        const { id } = req.params
        const updates = req.body

        const recipeIndex = recipes.findIndex(r => r.id === id)
        if (recipeIndex === -1) {
            return res.status(404).json({
                success: false,
                error: 'Recipe not found'
            })
        }

        recipes[recipeIndex] = {
            ...recipes[recipeIndex],
            ...updates,
            id // Preserve original ID
        }

        res.json({
            success: true,
            data: recipes[recipeIndex]
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to update recipe'
        })
    }
})

// Update recipe workflow status
app.patch('/recipes/:id/status', (req, res) => {
    try {
        const { id } = req.params
        const { status, reviewNotes } = req.body

        const recipeIndex = recipes.findIndex(r => r.id === id)
        if (recipeIndex === -1) {
            return res.status(404).json({
                success: false,
                error: 'Recipe not found'
            })
        }

        const recipe = recipes[recipeIndex]

        // Update workflow status and timestamps
        recipe.status = status
        recipe.updatedAt = new Date()
        if (reviewNotes) recipe.reviewNotes = reviewNotes

        if (status === 'under_review' || status === 'quality_review') {
            recipe.reviewedAt = new Date()
        }

        if (status === 'published') {
            recipe.publishedAt = new Date()
        }

        res.json({
            success: true,
            data: recipe
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to update recipe status'
        })
    }
})

// Delete recipe
app.delete('/recipes/:id', (req, res) => {
    try {
        const { id } = req.params

        const recipeIndex = recipes.findIndex(r => r.id === id)
        if (recipeIndex === -1) {
            return res.status(404).json({
                success: false,
                error: 'Recipe not found'
            })
        }

        recipes.splice(recipeIndex, 1)

        res.json({
            success: true,
            message: 'Recipe deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to delete recipe'
        })
    }
})

// Get workflow statistics
app.get('/workflow/stats', (req, res) => {
    try {
        const stats = {
            total: recipes.length,
            draft: recipes.filter(r => r.status === 'draft').length,
            pending_review: recipes.filter(r => r.status === 'pending_review').length,
            under_review: recipes.filter(r => r.status === 'under_review').length,
            quality_review: recipes.filter(r => r.status === 'quality_review').length,
            approved_for_publishing: recipes.filter(r => r.status === 'approved_for_publishing').length,
            published: recipes.filter(r => r.status === 'published').length,
            rejected: recipes.filter(r => r.status === 'rejected').length
        }

        res.json({
            success: true,
            data: stats
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to fetch workflow statistics'
        })
    }
})

app.listen(PORT, () => {
    console.log(`📝 Workflow Service running on port ${PORT}`)
})
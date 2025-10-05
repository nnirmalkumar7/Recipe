export interface Recipe {
    id: string;
    title: string;
    description: string;
    ingredients: Ingredient[];
    instructions: string[];
    cookingTime: number; // in minutes
    prepTime: number; // in minutes
    servings: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    cuisineType: string;
    tags: string[];
    images: string[];
    nutritionInfo?: NutritionInfo;
    createdAt: Date;
    updatedAt: Date;
    authorId: string;
    status: RecipeStatus;
    reviewComments?: ReviewComment[];
}

export interface Ingredient {
    id: string;
    name: string;
    quantity: number;
    unit: string;
    optional?: boolean;
}

export interface NutritionInfo {
    calories: number;
    protein: number; // grams
    carbs: number; // grams
    fat: number; // grams
    fiber: number; // grams
    sugar: number; // grams
}

export type RecipeStatus =
    | 'draft'
    | 'pending_review'
    | 'under_review'
    | 'quality_review'
    | 'approved_for_publishing'
    | 'published'
    | 'rejected';

export interface ReviewComment {
    id: string;
    reviewerId: string;
    comment: string;
    createdAt: Date;
    type: 'suggestion' | 'required_change' | 'approval' | 'rejection';
}

export interface User {
    id: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    avatar?: string;
    createdAt: Date;
    lastLoginAt?: Date;
    isActive: boolean;
}

export type UserRole = 'customer' | 'creator' | 'reviewer' | 'admin';

export interface WorkflowStep {
    id: string;
    name: string;
    description: string;
    requiredRole: UserRole;
    order: number;
    timeLimit?: number; // hours
}

export interface RecipeWorkflow {
    id: string;
    recipeId: string;
    currentStep: string;
    assignedReviewerId?: string;
    startedAt: Date;
    completedAt?: Date;
    steps: WorkflowStepExecution[];
}

export interface WorkflowStepExecution {
    stepId: string;
    status: 'pending' | 'in_progress' | 'completed' | 'skipped';
    assignedUserId?: string;
    startedAt?: Date;
    completedAt?: Date;
    comments?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface SearchFilters {
    query?: string;
    cuisineType?: string[];
    difficulty?: string[];
    maxCookingTime?: number;
    tags?: string[];
    sortBy?: 'relevance' | 'rating' | 'cookingTime' | 'createdAt';
    sortOrder?: 'asc' | 'desc';
}

export interface DashboardStats {
    totalRecipes: number;
    pendingReviews: number;
    publishedToday: number;
    averageReviewTime: number; // hours
    topCuisines: Array<{
        cuisine: string;
        count: number;
    }>;
}

export interface NotificationEvent {
    id: string;
    userId: string;
    type: 'recipe_submitted' | 'review_assigned' | 'review_completed' | 'recipe_published' | 'recipe_rejected';
    title: string;
    message: string;
    data?: Record<string, any>;
    read: boolean;
    createdAt: Date;
}

export interface AuditLog {
    id: string;
    userId: string;
    action: string;
    resourceType: 'recipe' | 'user' | 'workflow';
    resourceId: string;
    details: Record<string, any>;
    timestamp: Date;
}
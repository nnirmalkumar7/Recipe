import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '@shared/types'

const app = express()
const PORT = process.env.PORT || 8002

app.use(cors())
app.use(express.json())

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

// Mock user database
const users: User[] = [
    {
        id: '1',
        email: 'admin@recipe.com',
        username: 'admin',
        firstName: 'Recipe',
        lastName: 'Admin',
        role: 'admin',
        createdAt: new Date(),
        isActive: true
    },
    {
        id: '2',
        email: 'creator@recipe.com',
        username: 'creator1',
        firstName: 'Recipe',
        lastName: 'Creator',
        role: 'creator',
        createdAt: new Date(),
        isActive: true
    },
    {
        id: '3',
        email: 'reviewer@recipe.com',
        username: 'reviewer1',
        firstName: 'Recipe',
        lastName: 'Reviewer',
        role: 'reviewer',
        createdAt: new Date(),
        isActive: true
    }
]

// Password hashes (all passwords are 'password123')
const passwordHashes: Record<string, string> = {
    '1': '$2a$10$rOzJKKg7N5.5N.5N.5N.5N.5N.5N.5N.5N.5N.5N.5N.5N.5', // Mock hash
    '2': '$2a$10$rOzJKKg7N5.5N.5N.5N.5N.5N.5N.5N.5N.5N.5N.5N.5N.5',
    '3': '$2a$10$rOzJKKg7N5.5N.5N.5N.5N.5N.5N.5N.5N.5N.5N.5N.5N.5'
}

// Login endpoint
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body

        // Find user by email
        const user = users.find(u => u.email === email)
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials'
            })
        }

        // For demo purposes, accept 'password123' for all users
        if (password !== 'password123') {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials'
            })
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        )

        // Return user and token
        res.json({
            success: true,
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    username: user.username,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role
                },
                token
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Login failed'
        })
    }
})

// Register endpoint
app.post('/register', async (req, res) => {
    try {
        const { email, password, firstName, lastName, username } = req.body

        // Check if user already exists
        const existingUser = users.find(u => u.email === email || u.username === username)
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'User already exists'
            })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create new user
        const newUser: User = {
            id: Date.now().toString(),
            email,
            username,
            firstName,
            lastName,
            role: 'customer', // Default role
            createdAt: new Date(),
            isActive: true
        }

        users.push(newUser)
        passwordHashes[newUser.id] = hashedPassword

        // Generate JWT token
        const token = jwt.sign(
            { userId: newUser.id, email: newUser.email, role: newUser.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        )

        res.status(201).json({
            success: true,
            data: {
                user: {
                    id: newUser.id,
                    email: newUser.email,
                    username: newUser.username,
                    firstName: newUser.firstName,
                    lastName: newUser.lastName,
                    role: newUser.role
                },
                token
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Registration failed'
        })
    }
})

// Refresh token endpoint
app.post('/refresh', (req, res) => {
    try {
        const authHeader = req.headers.authorization
        const token = authHeader && authHeader.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                success: false,
                error: 'No token provided'
            })
        }

        jwt.verify(token, JWT_SECRET, (err: any, decoded: any) => {
            if (err) {
                return res.status(403).json({
                    success: false,
                    error: 'Invalid token'
                })
            }

            const user = users.find(u => u.id === decoded.userId)
            if (!user) {
                return res.status(404).json({
                    success: false,
                    error: 'User not found'
                })
            }

            // Generate new token
            const newToken = jwt.sign(
                { userId: user.id, email: user.email, role: user.role },
                JWT_SECRET,
                { expiresIn: '24h' }
            )

            res.json({
                success: true,
                data: { token: newToken }
            })
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Token refresh failed'
        })
    }
})

// Logout endpoint
app.post('/logout', (req, res) => {
    // In a real application, you might want to blacklist the token
    res.json({
        success: true,
        message: 'Logged out successfully'
    })
})

// Get current user endpoint
app.get('/me', (req, res) => {
    try {
        const authHeader = req.headers.authorization
        const token = authHeader && authHeader.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                success: false,
                error: 'No token provided'
            })
        }

        jwt.verify(token, JWT_SECRET, (err: any, decoded: any) => {
            if (err) {
                return res.status(403).json({
                    success: false,
                    error: 'Invalid token'
                })
            }

            const user = users.find(u => u.id === decoded.userId)
            if (!user) {
                return res.status(404).json({
                    success: false,
                    error: 'User not found'
                })
            }

            res.json({
                success: true,
                data: {
                    id: user.id,
                    email: user.email,
                    username: user.username,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role
                }
            })
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to get user'
        })
    }
})

app.listen(PORT, () => {
    console.log(`🔐 Auth Service running on port ${PORT}`)
})
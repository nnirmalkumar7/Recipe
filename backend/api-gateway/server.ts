import express from 'express'
import cors from 'cors'
import { createProxyMiddleware } from 'http-proxy-middleware'

const app = express()
const PORT = process.env.PORT || 8000

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        services: {
            'recipe-service': 'http://localhost:8001',
            'auth-service': 'http://localhost:8002',
            'workflow-service': 'http://localhost:8003'
        }
    })
})

// Recipe Service Proxy
app.use('/api/recipes', createProxyMiddleware({
    target: 'http://localhost:8001',
    changeOrigin: true,
    pathRewrite: {
        '^/api/recipes': ''
    }
}))

// Auth Service Proxy
app.use('/api/auth', createProxyMiddleware({
    target: 'http://localhost:8002',
    changeOrigin: true,
    pathRewrite: {
        '^/api/auth': ''
    }
}))

// Workflow Service Proxy
app.use('/api/workflow', createProxyMiddleware({
    target: 'http://localhost:8003',
    changeOrigin: true,
    pathRewrite: {
        '^/api/workflow': ''
    }
}))

// Catch all for undefined routes
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        path: req.originalUrl
    })
})

// Global error handler
app.use((err: any, req: any, res: any, next: any) => {
    console.error('API Gateway Error:', err)
    res.status(500).json({
        success: false,
        error: 'Internal server error'
    })
})

app.listen(PORT, () => {
    console.log(`🚀 API Gateway running on port ${PORT}`)
    console.log(`📋 Health check available at http://localhost:${PORT}/health`)
    console.log(`🔄 Proxying requests to:`)
    console.log(`  📝 Recipe Service: http://localhost:8001`)
    console.log(`  🔐 Auth Service: http://localhost:8002`)
    console.log(`  📊 Workflow Service: http://localhost:8003`)
})
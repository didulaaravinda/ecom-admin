import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
const app = express()
const port = process.env.PORT || 3000

import AdminJS from 'adminjs'
import AdminJSExpress from '@adminjs/express'
import AdminJSSequelize from '@adminjs/sequelize'

// import your custom loader (don’t redeclare it anywhere else)
import { componentLoader } from './admin/componentLoader.js'

import formidableMiddleware from 'express-formidable'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

import {
  sequelize,
  User,
  Product,
  Category,
  Order,
  OrderItem,
  Setting
} from './models/index.js'

import { adminResources } from './admin/resources.js'
import authRoutes from './routes/auth.js'
import auth from './middleware/auth.js'

app.use(express.json())
app.use('/api', authRoutes)

// 🔒 Protected test routes
app.get('/api/protected', auth(), (req, res) => {
  res.json({ message: `Hello ${req.user.email}!`, role: req.user.role })
})

app.get('/api/admin-only', auth('admin'), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.email}` })
})

// ⚙️ Step 1C — Stats route
app.get('/api/stats', async (req, res) => {
  try {
    const users = await User.count()
    const products = await Product.count()
    const orders = await Order.count()

    res.json({ users, products, orders })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
})

AdminJS.registerAdapter({
  Resource: AdminJSSequelize.Resource,
  Database: AdminJSSequelize.Database,
})

const adminJs = new AdminJS({
  componentLoader,
  databases: [sequelize],
  rootPath: '/admin',
  dashboard: {
  component: 'Dashboard', // ✅ use the name you registered in componentLoader
},

  resources: adminResources,
  branding: {
    companyName: 'My eCommerce Dashboard',
    logo: false,
  },
})


const adminRouter = AdminJSExpress.buildAuthenticatedRouter(
  adminJs,
  {
    authenticate: async (email, password) => {
      const user = await User.findOne({ where: { email } })
      if (!user) return false
      const valid = await bcrypt.compare(password, user.password)
      if (!valid) return false
      if (user.role !== 'admin') return false
      return user
    },
    cookiePassword: process.env.ADMIN_COOKIE_SECRET || 'supersecretcookie',
  },
  null,
  {
    resave: false,
    saveUninitialized: true,
  }
)

app.use(adminJs.options.rootPath, formidableMiddleware(), adminRouter)

app.get('/', (req, res) => res.send({ status: 'ok' }))

// ✅ Start the server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`)
})

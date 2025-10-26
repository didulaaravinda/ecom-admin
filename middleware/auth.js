// middleware/auth.js
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export default function auth(requiredRole = null) {
  return (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]
    if (!token) return res.status(401).json({ error: 'No token provided' })

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = decoded

      if (requiredRole && decoded.role !== requiredRole) {
        return res.status(403).json({ error: 'Forbidden' })
      }

      next()
    } catch (err) {
      return res.status(401).json({ error: 'Invalid token' })
    }
  }
}

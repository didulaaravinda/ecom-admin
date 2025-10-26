import { ComponentLoader } from 'adminjs'
import path from 'path'

export const componentLoader = new ComponentLoader()

// ✅ Register dashboard component
const __dirname = path.resolve()
const dashboardPath = path.join(__dirname, 'admin/components/Dashboard.jsx')

componentLoader.add('Dashboard', dashboardPath)
console.log('✅ Custom Dashboard component loaded')

export default componentLoader

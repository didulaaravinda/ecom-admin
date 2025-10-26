import uploadFeature from '@adminjs/upload'
import path from 'path'
import { componentLoader } from './componentLoader.js'
import { Product, Category, User, Order, OrderItem, Setting } from '../models/index.js'

const uploadPath = path.join('uploads')

// Product resource with upload + access control
const ProductResource = {
  resource: Product,
  options: {
    navigation: { name: 'Shop', icon: 'Box' },
    properties: {
      image: { isVisible: { list: true, filter: false, show: true, edit: true } },
    },
    actions: {
      new: { isAccessible: ({ currentAdmin }) => currentAdmin && currentAdmin.role === 'admin' },
      edit: { isAccessible: ({ currentAdmin }) => currentAdmin && currentAdmin.role === 'admin' },
      delete: { isAccessible: ({ currentAdmin }) => currentAdmin && currentAdmin.role === 'admin' },
    },
  },
  features: [
    uploadFeature({
      componentLoader, // ✅ same loader instance
      provider: { local: { bucket: uploadPath } },
      properties: {
        key: 'image',
        file: 'uploadFile',
        filePath: 'imagePath',
      },
      uploadPath: (record, filename) => `products/${record.id || 'new'}/${filename}`,
      validation: { mimeTypes: ['image/png', 'image/jpeg', 'image/jpg'] },
    }),
  ],
}

// Other resources with visibility and access control
export const adminResources = [
  ProductResource,
  {
    resource: User,
    options: {
      navigation: { name: 'Admin Controls', icon: 'User' },
      isAccessible: ({ currentAdmin }) => currentAdmin && currentAdmin.role === 'admin',
    },
  },
  {
    resource: Setting,
    options: {
      navigation: { name: 'Admin Controls', icon: 'Settings' },
      isAccessible: ({ currentAdmin }) => currentAdmin && currentAdmin.role === 'admin',
    },
  },
  { resource: Category },
  { resource: Order },
  { resource: OrderItem },
]

import Sequelize from 'sequelize'
import dotenv from 'dotenv'
import UserModel from './user.js'
import ProductModel from './product.js'
import CategoryModel from './category.js'
import OrderModel from './order.js'
import OrderItemModel from './orderItem.js'
import SettingModel from './setting.js'

dotenv.config()

// ✅ Connect to PostgreSQL
export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false,
  }
)

// ✅ Initialize all models
export const User = UserModel(sequelize)
export const Product = ProductModel(sequelize)
export const Category = CategoryModel(sequelize)
export const Order = OrderModel(sequelize)
export const OrderItem = OrderItemModel(sequelize)
export const Setting = SettingModel(sequelize)

// ✅ Define relationships
Category.hasMany(Product)
Product.belongsTo(Category)

Order.belongsTo(User)
User.hasMany(Order)

Order.hasMany(OrderItem)
OrderItem.belongsTo(Order)

Product.hasMany(OrderItem)
OrderItem.belongsTo(Product)

// ✅ Sync models
sequelize
  .sync({ alter: true })
  .then(() => console.log('✅ Database synced'))
  .catch((err) => console.error('❌ Sync error:', err))

export default {
  sequelize,
  User,
  Product,
  Category,
  Order,
  OrderItem,
  Setting,
}

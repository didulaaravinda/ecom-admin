import bcrypt from 'bcryptjs'
import { sequelize, User } from '../models/index.js'

const fixPassword = async () => {
  const user = await User.findOne({ where: { email: 'admin1@example.com' } })
  if (!user) {
    console.log('User not found')
    process.exit(0)
  }

  const hashed = await bcrypt.hash('yourpasswordhere', 10)
  user.password = hashed
  await user.save()

  console.log('✅ Password fixed for', user.email)
  process.exit(0)
}

await sequelize.sync()
await fixPassword()

// dbTest.js
const sequelize = require('./config/database');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');
    await sequelize.close();
  } catch (err) {
    console.error('❌ Unable to connect to the database:', err.message || err);
    process.exit(1);
  }
})();

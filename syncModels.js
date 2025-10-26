const db = require('./models');

(async () => {
  try {
    await db.sequelize.sync({ alter: true }); // use { force: true } to drop & recreate
    console.log('✅ All models synced successfully.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error syncing models:', err);
    process.exit(1);
  }
})();

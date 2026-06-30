require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`
🚀 ======================================
   Loan Bridge AI API Server
   Running on: http://localhost:${PORT}
   Environment: ${process.env.NODE_ENV || 'development'}
   Health: http://localhost:${PORT}/health
======================================
    `);
  });
};

startServer();

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err.message);
  process.exit(1);
});

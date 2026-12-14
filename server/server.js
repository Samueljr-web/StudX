const app = require('./app');
const connectDB = require('./config/db');
const env = require('./config/env');

(async () => {
  try {
    await connectDB();
    app.listen(env.port, () =>
      console.log(`StudExpress API running on http://localhost:${env.port}`)
    );
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
})();

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason);
});

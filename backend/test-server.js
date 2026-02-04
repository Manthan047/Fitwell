const { app, connectDB } = require('./server');


(async () => {
  try {
    await connectDB();
    const PORT = 4000;
    app.listen(PORT, () => {
      console.log(`🧪 Test server running on port ${PORT}`);
      console.log(`➡️  Test: http://localhost:${PORT}/api/health`);
    });
  } catch (err) {
    console.error('Failed to start test server:', err.message);
    process.exit(1);
  }
})();

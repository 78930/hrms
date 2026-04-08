import app from "./app.js";
import { connectDB } from "./config/db.js";
import { seedDefaults } from "./utils/seed.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await seedDefaults();

  app.listen(PORT, () => {
    console.log(`✓ Server listening on port ${PORT}`);
  });
};

startServer();

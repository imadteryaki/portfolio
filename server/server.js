import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;
const DB_RETRY_MS = 60_000;

// The contact form needs no database, so the API starts without waiting for it.
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const connectWithRetry = async () => {
  try {
    await connectDB();
  } catch {
    setTimeout(connectWithRetry, DB_RETRY_MS);
  }
};

connectWithRetry();

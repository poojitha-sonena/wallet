import express from "express";
import dotenv from "dotenv";
import { initDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";

dotenv.config();

const app = express();

app.use(rateLimiter);
app.use(express.json());

const PORT = process.env.PORT || 5002;

console.log("My port:", PORT);






app.use("/api/transactions", transactionsRoute);
// Initialize DB and start server
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is up and running on PORT ${PORT}`);
  });
});

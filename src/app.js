import cookieParser from "cookie-parser";
import dotenv from 'dotenv';
import cors from "cors";
import express from "express";
import 'express-async-errors';
dotenv.config();

// controllers
import {
  authController,
  gameController,
  purchaseController,
  searchController,
  tagController,
  userController,
} from "./core/init.js";
// routes
import { globalErrorHandler } from "./middlewares/error_handler.js";
import { authRoutes } from "./routes/auth_routes.js";
import { gamesRoutes } from "./routes/game_routes.js";
import { purchaseRoutes } from "./routes/purchase_routes.js";
import { searchRoutes } from "./routes/search_routes.js";
import { tagsRoutes } from "./routes/tag_routes.js";
import { userRoutes } from "./routes/user_routes.js";


// server
const app = express();
const port = 3000;

// config
app.use(cors({ origin: '*' }))

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(cookieParser());

// routes
app.use("/auth", authRoutes(authController));
app.use("/users", userRoutes(userController));
app.use("/games", gamesRoutes(gameController));
app.use("/purchase", purchaseRoutes(purchaseController));
app.use("/search", searchRoutes(searchController));
app.use("/tags", tagsRoutes(tagController));

// global error handler 
app.use(globalErrorHandler);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

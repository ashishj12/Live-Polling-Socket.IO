import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import teacherRoutes from "./src/routes/teacher.route.js";
import pollRoutes from "./src/routes/poll.route.js";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//api routes
app.use("/api/auth", teacherRoutes);
app.use("/api/poll", pollRoutes);

//connection to db
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connect to DB"))
  .catch((e) => {
    console.log("Error connection db ", e);
  });

// start server
app.listen(PORT, () => {
  console.log(`server is running at port ${PORT}`);
});

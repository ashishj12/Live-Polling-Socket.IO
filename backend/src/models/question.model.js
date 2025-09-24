import mongoose from "mongoose";
import OptionSchema from "./options.model.js";

const QuestionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  options: [OptionSchema],
  timeLimit: { type: Number, default: 60 },
  status: {
    type: String,
    enum: ["pending", "active", "closed"],
    default: "pending",
  },
  createdAt: { type: Date, default: Date.now },
});

const Question = mongoose.model("Question", QuestionSchema);
export default Question;
